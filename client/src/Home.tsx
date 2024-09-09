import React from "react";
import { Container} from "@mui/material";
import { Hint } from "./entities/Hint";
import axios from 'axios';
import RandomHintView from "./views/RandomHintView";
import CategoriesView from "./views/CategoriesViews";
import CategoryHintsView from "./views/CategoryHintsView";

type View = "random" | "categories" | "category";

const Home: React.FC = () => {
	const [currentHint, setCurrentHint] = React.useState<Hint | null>(null);
	const [loading, setLoading] = React.useState<boolean>(false);
	const [view, setView] = React.useState<View>("random");
	const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
	const [filteredHints, setFilteredHints] = React.useState<Hint[]>([]);
	const [hints, setHints] = React.useState<Hint[]>([]);

	React.useEffect(() => {
		const fetchHints = async () => {
			try {
				return await axios.get("/api/data");
			} catch (error) {
				console.error(error);
			}
		};
		setLoading(true);
		fetchHints()
			.then((response) => response?.data)
			.then(setHints)
			.finally(() => setLoading(false));
	}, []);

	React.useEffect(() => {
		const randomIndex = Math.floor(Math.random() * hints.length);
		const selectedHint = hints[randomIndex];
		setCurrentHint(selectedHint);
	}, [hints]);

	const getRandomHint = () => {
		setLoading(true);
		const randomIndex = Math.floor(Math.random() * hints.length);
		const selectedHint = hints[randomIndex];
		setCurrentHint(selectedHint);
		setLoading(false);
	};

	const filterHintsByCategory = async (category: string) => {
		setLoading(true);
		const filtered = hints.filter((hint: Hint) => hint.category === category);
		setFilteredHints(filtered);
		setSelectedCategory(category);
		setView("category");
		setLoading(false);
	};

	return (
		<Container maxWidth="xl" sx={{ paddingTop: 4 }}>
			{view === "random" && (
				<RandomHintView
					currentHint={currentHint}
					loading={loading}
					onShowRandomHint={getRandomHint}
					onShowCategories={() => setView("categories")}
				/>
			)}

			{view === "categories" && (
				<CategoriesView
					hints={hints}
					onSelectCategory={filterHintsByCategory}
					onBack={() => setView("random")}
				/>
			)}

			{view === "category" && selectedCategory && (
				<CategoryHintsView
					filteredHints={filteredHints}
					selectedCategory={selectedCategory}
					loading={loading}
					onBackToCategories={() => setView("categories")}
				/>
			)}
		</Container>
	);
};

export default Home;
