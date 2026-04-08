import { useState } from 'react'
import { ConfigProvider, theme } from 'antd';
import Dashboard from './pages/Dashboard'

function App() {

	return (
		<>
			<ConfigProvider
				theme={{
				token: {
					colorPrimary: '#f2711c',
					borderRadius: 16, 
					fontFamily: "'Inter', sans-serif",
				},
				components: {
					Card: {
					colorBgContainer: 'transparent', 
					},
					Button: {
					controlHeight: 42,
					boxShadow: '0 4px 10px rgba(242, 113, 28, 0.3)', 
					}
				}
				}}
			>
			<Dashboard />
			</ConfigProvider>
		</>
	)
}

export default App
