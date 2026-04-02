const { v4: uuidv4 } = require("uuid");
const { docClient } = require("../config/aws");
const { PutCommand, ScanCommand } = require("@aws-sdk/lib-dynamodb");

const TABLE = "LogMonitor";

exports.saveLog = async ({ type, message, serviceName }) => {
  const logEntry = {
    id: uuidv4(),
    type,
    message,
    serviceName,
    timestamp: new Date().toISOString(),
  };

  await docClient.send(
    new PutCommand({
      TableName: TABLE,
      Item: logEntry,
    })
  );

  return logEntry;
};

exports.getAllLogs = async () => {
  const result = await docClient.send(new ScanCommand({ TableName: TABLE }));
  return result.Items;
};
