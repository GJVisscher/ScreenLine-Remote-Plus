'use strict';
const util = require('homey-rfdriver').util;
const numberToCmdString = command => command.toString(2).padStart(4, '0');
const commandMap = new Map([
  ['up', numberToCmdString(0x7)],
  ['idle', numberToCmdString(0x2)],
  ['down', numberToCmdString(0xd)]
]);
const stateMap = new Map(Array.from(commandMap.entries()).map(([name, bits]) => [bits, name]));
module.exports = RFDriver => class SL2392S159 extends RFDriver {
  static payloadToData(payload) {
    const cmd = stateMap.get(util.bitArrayToString(payload.slice(11, 15)));
    const data = {
      address: util.bitArrayToString(payload.slice(15, 33)),
      code: util.bitArrayToString(payload.slice(34, 45)),
      eof: util.bitArrayToString(payload.slice(46, 48)),
      channel: parseInt(util.bitArrayToString(payload.slice(0, 11).reverse()), 2),
      group: payload.slice(0, 11).indexOf(1) === -1,
      cmd
    };
    if (cmd === 'up' || cmd === 'down') {
      data.direction = cmd;
      data.windowcoverings_state = cmd;
    } else if (cmd === 'idle') {
      data.windowcoverings_state = 'idle';
    }
    data.id = `${data.address}:${data.channel}`;
    return data;
  }
  static dataToPayload(data) {
    if (!data || typeof data.address !== 'string' || data.address.length !== 18) return null;
    const command = commandMap.get(data.command || data.windowcoverings_state);
    if (!command) return null;
    const channel = Number(data.channel);
    if (!Number.isInteger(channel) || channel < 0 || channel > 2047) return null;
    const channelBits = channel.toString(2).padStart(11, '0').split('').reverse();
    return channelBits.concat(
      command.split('').map(Number),
      util.bitStringToBitArray(data.address),
      Number(command[data.cmdbit33 || 0]),
      util.bitStringToBitArray(data.code),
      Number(command[data.cmdbit45 || 3]),
      util.bitStringToBitArray(data.eof)
    );
  }
};