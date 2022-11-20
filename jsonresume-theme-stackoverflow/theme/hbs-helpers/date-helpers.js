const moment = require('moment');

const dateFormat = 'YYYY-MM-DD';
const myFormat = 'MMM YYYY';
const yFormat = 'YYYY';
const dmyFormat = 'D MMM YYYY';

const dateHelpers = {
  MY: date => moment(date.toString(), [dateFormat]).format(myFormat),
  Y: date => moment(date.toString(), [dateFormat]).format(yFormat),
  DMY: date => moment(date.toString(), [dateFormat]).format(dmyFormat),
  MY_es: date => moment(date.toString(), [dateFormat]).locale('es').format(myFormat),
  Y_es: date => moment(date.toString(), [dateFormat]).locale('es').format(yFormat),
  DMY_es: date => moment(date.toString(), [dateFormat]).locale('es').format(dmyFormat)
};

module.exports = { dateHelpers };
