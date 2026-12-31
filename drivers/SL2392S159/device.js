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
    const commandBits = util.bitArrayToString(payload.slice(11, 15));
    const cmd = stateMap.get(commandBits);
    const group = payload.slice(0, 11).indexOf(1) === -1;
    const data = {
      address: util.bitArrayToString(payload.slice(15, 33)),
      code: util.bitArrayToString(payload.slice(34, 45)),
      eof: util.bitArrayToString(payload.slice(46, 48)),
      channel: group ? 99 : parseInt(util.bitArrayToString(payload.slice(0, 11).reverse()), 2),
      group,
      cmd,
      cmdbit33: commandBits.indexOf(payload[33] + '1'),
      cmdbit45: commandBits.indexOf(payload[45] + '1')
    };
    if (data.cmdbit33 === 1) data.cmdbit33 = 2;
    if (data.cmdbit45 === 1) data.cmdbit45 = 2;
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
    if (typeof data.code !== 'string' || data.code.length !== 11 ||
        typeof data.eof !== 'string' || data.eof.length !== 2) return null;
    const command = commandMap.get(data.command || data.windowcoverings_state);
    if (!command) return null;
    const channel = Number(data.channel);
    if (!Number.isInteger(channel) || channel < 1 || channel > 99) return null;
    // Channel 99 is the remote's group/all-blinds key, encoded as eleven zero bits.
    const channelBits = channel === 99
      ? Array(11).fill(0)
      : channel.toString(2).padStart(11, '0').split('').reverse().map(Number);
    const bit33 = command[data.cmdbit33];
    const bit45 = command[data.cmdbit45];
    if (bit33 === undefined || bit45 === undefined) return null;
    return channelBits.concat(
      command.split('').map(Number),
      util.bitStringToBitArray(data.address),
      Number(bit33),
      util.bitStringToBitArray(data.code),
      Number(bit45),
      util.bitStringToBitArray(data.eof)
    );
  }
};