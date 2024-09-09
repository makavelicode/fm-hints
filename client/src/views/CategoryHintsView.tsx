import React from "react";
import { Button, Typography } from "@mui/material";
import CategoryHints from "../components/CategoryHints";
import { Hint } from "../entities/Hint";

interface CategoryHintsViewProps {
	filteredHints: Hint[];
	selectedCategory: string;
	loading: boolean;
	onBackToCategories: () => void;
}

const CategoryHintsView: React.FC<CategoryHintsViewProps> = (props: CategoryHintsViewProps) => {
	return (
		<>
			<Typography variant="h4" gutterBottom>
				Hints for Category: {props.selectedCategory}
			</Typography>
			<CategoryHints hints={props.filteredHints} loading={props.loading} />
			<Button
				variant="contained"
				color="secondary"
				onClick={props.onBackToCategories}
				sx={{ marginTop: 2, marginBottom: 10 }}
			>
				Back to Categories
			</Button>
		</>
	);
};

export default CategoryHintsView;
