import { ERROR } from '../constants';
export const checkAccess = (accessArr, role) => (accessArr.includes(role) ? null : ERROR.RESTRICTED_ACCESS);
