import axios from "axios";

export const fetchRandomQuote = async () => {
  const response = await axios.get("https://zenquotes.io/api/random");

  const item = response.data[0]; // array response

  return {
    text: item.q,
    author: item.a,
  };
};
