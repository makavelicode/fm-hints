import React, { useState } from "react";
import { Container, Button, Typography } from "@mui/material";
import { Hint } from "./entities/Hint";
import HintCard from "./components/HintCard";
import CategoryList from "./components/CategoryList";
import CategoryHints from "./components/CategoryHints";
import axios from 'axios';

type View = "random" | "categories" | "category";

const Home: React.FC = () => {
	const [currentHint, setCurrentHint] = useState<Hint | null>(null);
	const [loading, setLoading] = useState<boolean>(false);
	const [view, setView] = useState<View>("random");
	const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
	const [filteredHints, setFilteredHints] = useState<Hint[]>([]);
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
				<>
					<HintCard hint={currentHint} loading={loading} />
					<Button
						variant="contained"
						color="primary"
						onClick={getRandomHint}
						sx={{ marginTop: 2, marginRight: 2 }}
					>
						Show Another Random Hint
					</Button>
					<Button
						variant="contained"
						color="secondary"
						onClick={() => setView("categories")}
						sx={{ marginTop: 2, marginRight: 2 }}
					>
						Categories
					</Button>
				</>
			)}

			{view === "categories" && (
				<>
					<Typography variant="h4" gutterBottom>
						Select a Category
					</Typography>
					<CategoryList hints={hints} onSelectCategory={filterHintsByCategory} />
					<Button
						variant="contained"
						color="secondary"
						onClick={() => setView("random")}
						sx={{ marginTop: 2 }}
					>
						Back
					</Button>
				</>
			)}

			{view === "category" && selectedCategory && (
				<>
					<Typography variant="h4" gutterBottom>
						Hints for Category: {selectedCategory}
					</Typography>
					<CategoryHints hints={filteredHints} loading={loading} />
					<Button
						variant="contained"
						color="secondary"
						onClick={() => setView("categories")}
						sx={{ marginTop: 2, marginBottom: 10 }}
					>
						Back to Categories
					</Button>
				</>
			)}
		</Container>
	);
};

export default Home;
