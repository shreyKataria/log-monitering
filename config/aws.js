require("dotenv").config();
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");

const { DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");

const { SNSClient } = require("@aws-sdk/client-sns");

const config = {
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
};

// DynamoDB
const dynamoClient = new DynamoDBClient(config);
const docClient = DynamoDBDocumentClient.from(dynamoClient);

// SNS
const snsClient = new SNSClient(config);

module.exports = { docClient, snsClient };
