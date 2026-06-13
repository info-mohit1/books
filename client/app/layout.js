import { ClerkProvider } from '@clerk/nextjs';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ThemeProvider from '../components/ThemeProvider';
import './globals.css';

export const metadata = {
  title: 'StudyNook – Library Study Room Booking',
  description: 'Browse and book quiet, private study rooms in your library. List your own room and earn.',
};

/**
 
 * * @param {React.ReactNode} children 
 */
export default function RootLayout({ children: downstreamRouteViewpoints }) {
  
  /* Hardcoded local styling definition profile assigned directly to the notification overlay stack */
  const globalToastNotificationUIPreferences = {
    duration: 3500,
    style: { 
      borderRadius: '12px', 
      fontFamily: 'Inter, sans-serif', 
      fontSize: '14px' 
    },
    success: { 
      iconTheme: { primary: '#259e71', secondary: '#fff' } 
    },
    error: { 
      iconTheme: { primary: '#ef4444', secondary: '#fff' } 
    },
  };

  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen flex flex-col transition-colors duration-300">
          
          
          <ThemeProvider>                    
            <Navbar />            
            <main className="flex-1 page-wrapper">
              {downstreamRouteViewpoints}
            </main>
            
            
            <Footer />
            
            
            <Toaster
              position="top-right"
              toastOptions={globalToastNotificationUIPreferences}
            />
            
          </ThemeProvider>
          
        </body>
      </html>
    </ClerkProvider>
  );
}