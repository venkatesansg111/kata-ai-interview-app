import './globals.css';

export const metadata = {
  title: 'InterviewAI \u2014 AI-Assisted Interview Screening',
  description: 'Automated, intelligent candidate evaluation powered by AI.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
