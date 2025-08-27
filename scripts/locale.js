// Node.js의 파일 시스템 모듈 (파일 생성, 삭제, 읽기, 쓰기 등)
import fs from 'fs';

// 경로 관련 유틸 (운영체제에 맞게 경로 생성, 조작)
import path from 'path';

// Google API 클라이언트 라이브러리. 스프레드시트 등 Google 서비스에 접근할 수 있음
import { google } from 'googleapis';

// .env 파일의 환경 변수를 process.env로 불러올 수 있게 해주는 모듈
import dotenv from 'dotenv';

// ESM 환경에서 __filename을 사용할 수 있도록 도와주는 유틸
import { fileURLToPath } from 'url';

// .env 파일 로드 → process.env에 환경변수 설정됨
dotenv.config();

// ESM 환경에서는 __filename, __dirname이 없으므로 직접 정의
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Google Sheets API 접근 권한 범위 (readonly)
const SCOPES = ['https://www.googleapis.com/auth/spreadsheets.readonly'];

// 인증 정보 JSON 파일 경로
const CREDENTIALS_PATH = path.resolve(__dirname, '../credentials.json');

// 번역 메시지 JSON이 저장될 디렉토리 경로
const OUTPUT_DIR = path.resolve(process.cwd(), 'src', 'messages');

// .env에 정의된 Google Spreadsheet ID
const SHEET_ID = process.env.SPREADSHEET_ID;

// ────────────────────────────────
// 'a.b.c' 형식의 key를 중첩 객체로 변환하는 유틸 함수
// 예: 'home.title' → { home: { title: value } }
// ────────────────────────────────
const setNested = (obj, keyPath, value) => {
  const keys = keyPath.split('.'); // 'a.b.c' → ['a', 'b', 'c']
  let current = obj;
  keys.forEach((key, idx) => {
    if (idx === keys.length - 1) {
      current[key] = value; // 마지막 키 → 값 대입
    } else {
      current[key] = current[key] || {}; // 객체가 없으면 새로 생성
      current = current[key]; // 다음 depth로 이동
    }
  });
};

// ────────────────────────────────
// messages 폴더 초기화
// 기존 폴더 삭제 후 새로 생성
// ────────────────────────────────
const resetOutputFolder = () => {
  if (fs.existsSync(OUTPUT_DIR)) fs.rmSync(OUTPUT_DIR, { recursive: true }); // 폴더 삭제
  fs.mkdirSync(OUTPUT_DIR); // 새 폴더 생성
};

// ────────────────────────────────
// 구글 스프레드시트 → JSON 파일 생성 메인 함수
// ────────────────────────────────
const generateLocaleFiles = async () => {
  // 인증 객체 생성 (서비스 계정 keyFile 이용)
  const auth = new google.auth.GoogleAuth({
    keyFile: CREDENTIALS_PATH,
    scopes: SCOPES,
  });

  // Google Sheets API 초기화
  const sheets = google.sheets({ version: 'v4', auth });

  // 스프레드시트 전체 메타데이터 조회 (모든 시트 목록 포함)
  const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId: SHEET_ID });

  // 출력 폴더 초기화
  resetOutputFolder();

  // 번역 결과를 저장할 객체. { ko: {...}, en: {...} }
  const translations = {};

  // 스프레드시트 내 모든 시트 순회
  for (const sheet of spreadsheet.data.sheets || []) {
    const sheetName = sheet.properties.title;
    console.log(`[시트 처리 중]: ${sheetName}`);

    // 해당 시트의 모든 데이터 가져오기 (A열~Z열)
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_ID,
      range: `${sheetName}!A:Z`,
    });

    const rows = res.data.values;
    if (!rows || rows.length < 2) continue; // 빈 시트 or 헤더만 있는 경우 스킵

    const [headers, ...data] = rows; // 첫 번째 줄 = 헤더, 나머지 = 데이터
    const keyIndex = headers.indexOf('key'); // 'key' 열 찾기
    if (keyIndex === -1) continue; // key 열이 없다면 스킵

    // key 외의 나머지 열은 언어 코드로 간주 (예: ko, en)
    const langList = headers.filter((h) => h !== 'key');

    // translations 객체에 언어별 초기화
    langList.forEach((lang) => {
      if (!translations[lang]) translations[lang] = {};
    });

    // 각 행 처리
    data.forEach((row) => {
      const rawKey = row[keyIndex]?.trim(); // key 값 추출
      if (!rawKey) return;

      langList.forEach((lang) => {
        const value = row[headers.indexOf(lang)] || ''; // 언어별 번역 텍스트
        // '시트명.key' 형태로 중첩된 객체 구성
        setNested(translations[lang], `${sheetName}.${rawKey}`, value);
      });
    });
  }

  // 번역 데이터를 언어별 JSON 파일로 저장
  Object.entries(translations).forEach(([lang, content]) => {
    const filePath = path.join(OUTPUT_DIR, `${lang}.json`);
    fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf-8');
    console.log(`✅ [완료] ${lang}.json 저장됨`);
  });
};

// ────────────────────────────────
// 실행 및 에러 핸들링
// ────────────────────────────────
generateLocaleFiles().catch((err) => {
  console.error('❌ [에러 발생]:', err);
  process.exit(1); // 에러 시 프로세스 종료 (비정상 종료)
});
