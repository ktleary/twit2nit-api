const { Agent } = require("secret-agent");

const createAgent = async options => {
	const agentOptions = options || {
		showReplay: false,
		browserEmulatorId: "chrome-latest",
		blockedResourceTypes: ["All"],
	};
	const agent = await new Agent(agentOptions);
	return agent;
};

module.exports = createAgent;
certbot -d termite.moe,www.termite.moe,twit2nit.xyz,www.twit2nit.xyz --expand
