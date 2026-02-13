import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter, Routes, Route } from "react-router";
import { ThemeProvider } from './context/theme-provider.tsx';
import WeatherDashboard from './pages/weather-dashboard.tsx';
import CityPage from './pages/city-page.tsx';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 5 * 60 * 1000, // 5 minutes
			gcTime: 10 * 60 * 1000,
			retry: false,
			refetchOnWindowFocus: false
		}
	}
})

createRoot(document.getElementById('root')!).render(
	<QueryClientProvider client={queryClient}>
		<BrowserRouter>
			<ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
				<App>
					<Routes>
						<Route path="/" element={<WeatherDashboard />} />
						<Route path="/city/:cityName" element={<CityPage />} />
					</Routes>
				</App>
			</ThemeProvider>
		</BrowserRouter>
	</QueryClientProvider>
)
