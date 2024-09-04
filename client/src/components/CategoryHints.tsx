import React from "react";
import { Grid } from "@mui/material";
import { Hint } from "../entities/Hint";
import HintCard from "./HintCard";

interface CategoryHintsProps {
	hints: Hint[];
	loading: boolean;
}

const CategoryHints: React.FC<CategoryHintsProps> = ({ hints, loading }) => {
	return (
		<Grid container spacing={2}>
			{hints.map((hint) => (
				<Grid item xs={12} key={hint.id}>
					<HintCard hint={hint} loading={loading} />
				</Grid>
			))}
		</Grid>
	);
};

export default CategoryHints;
