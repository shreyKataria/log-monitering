const { snsClient } = require("../config/aws");
const { PublishCommand } = require("@aws-sdk/client-sns");

exports.sendErrorAlert = async (logEntry) => {
  const { serviceName, message, timestamp } = logEntry;
  try {
    const response = await snsClient.send(
      new PublishCommand({
        TopicArn: process.env.SNS_TOPIC_ARN,
        Subject: `ERROR in ${serviceName}`,
        Message: `🚨 ERROR ALERT\nService: ${serviceName}\nMessage: ${message}\nTime: ${timestamp}`,
      })
    );

    console.log("SNS SUCCESS:", response);
  } catch (error) {
    console.error("SNS ERROR:", err);
  }
};

exports.infoAlert = async (logEntry) => {
  const { serviceName, message, timestamp } = logEntry;

  await snsClient.send(
    new PublishCommand({
      TopicArn: process.env.SNS_TOPIC_ARN,
      Subject: `You have information for ${serviceName}`,
      Message: `✌🏻 Info ALERT\nService: ${serviceName}\nMessage: ${message}\nTime: ${timestamp}`,
    })
  );
};
