import { Route, Routes } from 'react-router-dom';
import AppData from './context/AppContext';
import Home from './pages/home/Home';
import Rmtdev from './pages/rmtdev/components/App';

export default function App() {
	const { info } = AppData();
	return (
		<Routes>
			<Route path="/" element={<Home />}></Route>
			<Route path="/rmtdev" element={<Rmtdev />} />
			{info.map((project) => {
				if (project.name === 'rmtdev') {
					return <Route key={project.id} path="/rmtdev" element={<Rmtdev />} />;
				}
				return (
					<Route
						key={project.id}
						path={`/${project.name}`}
						element={project?.element}
					></Route>
				);
			})}
		</Routes>
	);
}


