# TODO

- Would be great to show a tutorial with game implementation

# Steam P2P implmentation:

- we need to have a custom server running in electron process
- for all players, we have a specific implementation of IClient which is talking to electron backend
- electron backend either fowards calls to server via P2PSession, or communicates with a local server


## Backlog ideas

- Add bot-player support as a dedicated component or plugin.
- Add a generic undo mechanism based on state patches or action history.
- Add an effect-driven game example to demonstrate complex turn-based interactions.
