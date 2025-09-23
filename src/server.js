const app = require("./index");

const PORT = process.env.PORT || 3000;
// console.log(PORT);
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
