import React from "react";
import { Grid, Card, CardActionArea, CardContent, Typography } from "@mui/material";

interface CategoryListProps {
	hints: any[];
	onSelectCategory: (category: string) => void;
}

const CategoryList: React.FC<CategoryListProps> = ({ hints, onSelectCategory }) => {
	const categories = Array.from(new Set(hints.map((hint) => hint.category)));

	return (
		<Grid container spacing={2}>
			{categories.map((category) => (
				<Grid item xs={12} sm={6} md={4} key={category}>
					<Card sx={{ backgroundColor: "#2A2A2A" }}>
						<CardActionArea onClick={() => onSelectCategory(category)}>
							<CardContent>
								<Typography variant="h6" gutterBottom>
									{category}
								</Typography>
							</CardContent>
						</CardActionArea>
					</Card>
				</Grid>
			))}
		</Grid>
	);
};

export default CategoryList;
