export type RoomErrorCode = 'RATE_LIMITED' | 'NOT_FOUND' | 'INVALID_FILE' | 'TRIAL_USED' | 'PASS_REQUIRED' | 'TRIAL_ENDED' | 'SIGNER_INVALID' | 'UNKNOWN';

export class RoomError extends Error {
  constructor(public readonly code: RoomErrorCode) {
    super(code);
  }
}
