import React from "react";
import { Button, Typography } from "@mui/material";
import CategoryList from "../components/CategoryList";
import { Hint } from "../entities/Hint";

interface CategoriesViewProps {
	hints: Hint[];
	onSelectCategory: (category: string) => void;
	onBack: () => void;
}

const CategoriesView: React.FC<CategoriesViewProps> = (props: CategoriesViewProps) => {
	return (
		<>
			<Typography variant="h4" gutterBottom>
				Select a Category
			</Typography>
			<CategoryList hints={props.hints} onSelectCategory={props.onSelectCategory} />
			<Button
				variant="contained"
				color="secondary"
				onClick={props.onBack}
				sx={{ marginTop: 2 }}
			>
				Back
			</Button>
		</>
	);
};

export default CategoriesView;
