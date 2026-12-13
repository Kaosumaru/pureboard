import { useEffect } from 'react';
import { Signal } from 'typed-signals';

export type OnActionHandler<Action, Data> = (action: Action, prevState: Data) => void;

// creates a hook registering a handler for actions emitted by the signal
export function createUseOnAction<Action, Data>(signal: Signal<OnActionHandler<Action, Data>>): (handler: OnActionHandler<Action, Data>) => void {
  return (handler: OnActionHandler<Action, Data>) => {
    useEffect(() => {
      const connection = signal.connect(handler);
      return () => {
        connection.disconnect();
      };
    }, [handler]);
  };
}
