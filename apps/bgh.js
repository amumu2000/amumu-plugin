import plugin from '../../../lib/plugins/plugin.js';

export class bgh extends plugin {

    constructor() {
        super({
            name: 'Better Gacha Help',
            dsc: '更好的抽卡链接获取帮助',
            event: 'message',
            priority: -114514,
            rule: [
                {
                    reg: '#抽卡帮助|记录帮助',
                    fnc: 'help'
                },
            ]
        });
    }

    async help(e) {
        let helpMsg = [
            "1. 准备好米游社APP",
            "2. 群里，或者私聊机器人，发送【#扫码登录】指令。",
            "3. 使用米游社扫机器人发送的二维码，登录",
            "4. 原神：发送【#更新抽卡记录】同步最近180天抽卡记录，若提瓦特小助手有180天前的记录，可以【更新小助手记录】获取同步。",
            "5. 崩铁：抽卡记录需要手动抓包获取抽卡链接后，发送给机器人。推荐使用Starward第三方米哈游启动器，使用自带的抓链接功能。",
        ]
        await this.reply(helpMsg.join('\n'));
        return true;
    }
}


