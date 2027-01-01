import { afterAll } from 'bun:test';

/** happy-dom has no Web Audio: counts the notes the app starts. */
export const fakeAudio = () => {
  const played = { notes: 0 };

  class FakeNode {
    connect(node: unknown) {
      return node;
    }
  }

  class FakeAudioContext {
    currentTime = 0;
    state = 'running';
    destination = new FakeNode();

    createOscillator() {
      return Object.assign(new FakeNode(), {
        type: 'sine',
        frequency: { value: 0 },
        start: () => {
          played.notes += 1;
        },
        stop: () => {},
      });
    }

    createGain() {
      return Object.assign(new FakeNode(), {
        gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} },
      });
    }
  }

  const original: unknown = Reflect.get(window, 'AudioContext');
  Reflect.set(window, 'AudioContext', FakeAudioContext);
  afterAll(() => {
    Reflect.set(window, 'AudioContext', original);
  });

  return played;
};
