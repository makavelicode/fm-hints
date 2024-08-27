import React from "react";
import { Card, CardContent, Typography, CircularProgress, Box } from "@mui/material";
import { Hint } from "../entities/Hint";

interface HintCardProps {
	hint: Hint | null;
	loading: boolean;
}

const HintCard: React.FC<HintCardProps> = ({ hint, loading }) => {
	return (
		<Card sx={{ marginTop: 2, backgroundColor: "#2A2A2A", position: "relative" }}>
			<CardContent>
				{loading ? (
					<Box
						sx={{
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							height: "150px",
						}}
					>
						<CircularProgress />
					</Box>
				) : (
					hint && (
						<>
							<Typography variant="h6" gutterBottom>
								Hint: {hint.text}
							</Typography>
							<Typography variant="body2" color="#BB86FC">
								Translation: {hint.translation}
							</Typography>
						</>
					)
				)}
			</CardContent>
		</Card>
	);
};

export default HintCard;
