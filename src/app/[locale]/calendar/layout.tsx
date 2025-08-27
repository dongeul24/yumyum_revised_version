import CalendarDateContext from '@/features/calendar/model/CalendarDateContext';

export default function RootLayout({
  children,
  dailyNutritionModal,
}: Readonly<{
  children: React.ReactNode;
  dailyNutritionModal?: React.ReactNode;
}>) {
  return (
    <CalendarDateContext>
      {children}
      {dailyNutritionModal}
    </CalendarDateContext>
  );
}
