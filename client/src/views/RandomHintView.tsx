import React from "react";
import {Button} from "@mui/material";
import HintCard from "../components/HintCard";
import {Hint} from "../entities/Hint";

interface RandomHintViewProps {
	currentHint: Hint | null;
	loading: boolean;
	onShowRandomHint: () => void;
	onShowCategories: () => void;
}

const RandomHintView: React.FC<RandomHintViewProps> = (props: RandomHintViewProps) => {
	return (
		<>
			<HintCard hint={props.currentHint} loading={props.loading}/>
			<Button
				variant="contained"
				color="primary"
				onClick={props.onShowRandomHint}
				sx={{marginTop: 2, marginRight: 2}}
			>
				Show Another Random Hint
			</Button>
			<Button
				variant="contained"
				color="secondary"
				onClick={props.onShowCategories}
				sx={{marginTop: 2, marginRight: 2}}
			>
				Categories
			</Button>
		</>
	);
};

export default RandomHintView;
