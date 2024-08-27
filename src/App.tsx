import React, { useEffect, useState } from "react";
import { Container, Button, Typography } from "@mui/material";
import hints from "./resources/hints.json";
import { Hint } from "./entities/Hint";
import HintCard from "./components/HintCard";
import CategoryList from "./components/CategoryList";
import CategoryHints from "./components/CategoryHints";
import axios from "axios";

const DEEPL_API_KEY = process.env.REACT_APP_DEEPL_API_KEY;
const DEEPL_API_URL = process.env.REACT_APP_DEEPL_API_URL;

type View = "random" | "categories" | "category" | "roleSelection" | "roleDetails";
type RoleId = number;

const App: React.FC = () => {
	const [currentHint, setCurrentHint] = useState<Hint | null>(null);
	const [loading, setLoading] = useState<boolean>(false);
	const [view, setView] = useState<View>("random");
	const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
	const [filteredHints, setFilteredHints] = useState<Hint[]>([]);

	const getRandomHint = () => {
		setLoading(true);
		const randomIndex = Math.floor(Math.random() * hints.length);
		const selectedHint = hints[randomIndex];
		setCurrentHint(selectedHint);
		translateHint(selectedHint).then((hint) =>
			hint ? setCurrentHint(hint as Hint) : setCurrentHint(null)
		);
	};

	const translateHint = async (hint: Hint): Promise<Hint | undefined> => {
		try {
			if (DEEPL_API_URL) {
				const response = await axios.post(DEEPL_API_URL, null, {
					params: {
						auth_key: DEEPL_API_KEY,
						text: hint.text,
						target_lang: "PL",
					},
				});
				hint.translation = response.data.translations[0].text;
			}
			return hint;
		} catch (error) {
			console.error("Error translating hint:", error);
		} finally {
			setLoading(false);
		}
		return undefined;
	};

	const filterHintsByCategory = async (category: string) => {
		setLoading(true);
		const filtered = hints.filter((hint) => hint.category === category);
		const translatedHints = await Promise.all(
			filtered.map((hint) => translateHint(hint))
		);
		setFilteredHints(translatedHints.filter(Boolean) as Hint[]);
		setSelectedCategory(category);
		setView("category");
	};

	useEffect(() => {
		getRandomHint();
	}, []);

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

export default App;
