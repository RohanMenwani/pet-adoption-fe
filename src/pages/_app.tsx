import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import { store } from '@/store';
import Layout from '@/components/layout/Layout';

function AppContent({ Component, pageProps }: AppProps) {
  return (
      <Component {...pageProps} />
  );
}

export default function App(props: AppProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Initialize theme from localStorage
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <Provider store={store}>
      <ThemeProvider 
        attribute="class" 
        defaultTheme="light" 
        enableSystem={true}
        disableTransitionOnChange
      >
        <AppContent {...props} />
        <Toaster position="top-right" />
      </ThemeProvider>
    </Provider>
  );
}



// import '@/styles/globals.css';
// import type { AppProps } from 'next/app';
// import { Provider } from 'react-redux';
// import { ThemeProvider } from 'next-themes';
// import { Toaster } from 'react-hot-toast';
// import { store } from '@/store';
// import { useEffect, useState } from 'react';
// import { useAppDispatch } from '@/store/hooks';
// import { setUser } from '@/store/slices/authSlice';
// import Layout from '@/components/layout/Layout';

// export default function App({ Component, pageProps }: AppProps) {
//   const [mounted, setMounted] = useState(false);
//   const dispatch = useAppDispatch();


//   useEffect(() => {
//     // Load auth state AFTER hydration
//     const token = localStorage.getItem('token');
//     const userStr = localStorage.getItem('user');

//     if (token && userStr) {
//       dispatch(setUser({
//         token,
//         user: JSON.parse(userStr),
//       }));
//     }

//     setMounted(true);
//   }, [dispatch]);

//   if (!mounted) return null;
//   return (
//     <Provider store={store}>
//       <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
//         <Layout>
//         <Component {...pageProps} />
//         </Layout>
//         <Toaster position="top-right" />
//       </ThemeProvider>
//     </Provider>
//   );
// }
