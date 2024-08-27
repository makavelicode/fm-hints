import { createTheme } from "@mui/material/styles";

const theme = createTheme({
	palette: {
		mode: "dark",
		background: {
			default: "#121212",
			paper: "#1E1E1E",
		},
		primary: {
			main: "#BB86FC",
		},
		secondary: {
			main: "#03DAC5",
		},
		text: {
			primary: "#E0E0E0",
			secondary: "#B0B0B0",
		},
	},
	components: {
		MuiButton: {
			styleOverrides: {
				root: {
					backgroundColor: "#BB86FC",
					"&:hover": {
						backgroundColor: "#9E68CC",
					},
				},
			},
		},
	},
});

export default theme;
