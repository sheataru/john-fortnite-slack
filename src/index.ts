import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});


(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> *hype build up* welcome to hell :aga: *counting stars by avicii plays*`);
        }
    });

    app.message('kicad', async ({ say }) => {
        await say(`oh kicad mmbmnmnmnm.,,.,.., i love kicad....`);
    });

    app.command('/67', async ({ ack, respond }) => {
        await ack();
        app.logger.info('hahaha 67 lololol');
        await respond(`67777777 six seven sixty seven`);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('JOHN IS HERE.');
})();