require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
    console.log(`👶 Child Service running smoothly on port ${PORT}`);
});