import { describe, it, expect } from 'vitest';

// getBytecode resolves a loader registered for a contract address. It must
// not execute any loader on import, and must return null for unregistered
// addresses so the viewer can fall back to TokenViewer.
describe('getBytecode', () => {
  it('returns null for an address with no registered loader', async () => {
    const { getBytecode } = await import('@/constants/bytecodes');
    expect(await getBytecode('0x0000000000000000000000000000000000000000')).toBeNull();
  });

  it('is case-insensitive on the address key', async () => {
    const { getBytecode, registerBytecode } = await import('@/constants/bytecodes');
    registerBytecode('0xAbCdEf00000000000000000000000000000000000', () =>
      Promise.resolve({ default: '0xdeadbeef' }),
    );
    expect(await getBytecode('0xABCDEF00000000000000000000000000000000000')).toBe('0xdeadbeef');
  });

  it('returns null when the loaded module has no default export', async () => {
    const { getBytecode, registerBytecode } = await import('@/constants/bytecodes');
    registerBytecode('0x0000000000000000000000000000000000000001', () =>
      Promise.resolve({} as { default: string }),
    );
    expect(await getBytecode('0x0000000000000000000000000000000000000001')).toBeNull();
  });

  it('returns null when the default export is empty', async () => {
    const { getBytecode, registerBytecode } = await import('@/constants/bytecodes');
    registerBytecode('0x0000000000000000000000000000000000000002', () =>
      Promise.resolve({ default: '' }),
    );
    expect(await getBytecode('0x0000000000000000000000000000000000000002')).toBeNull();
  });
});