const OpenAI = require("openai");

const configureOpenAI = () => {
  return new OpenAI({
    apiKey: process.env.OPEN_AI_SECRET,
    organization: process.env.OPENAI_ORGANIZATION_ID, // optional
  });
};

module.exports = { configureOpenAI };
