// The party for the flat Cheese Heist: the same line to the server and the same lobby as in the 3D game. Bundled into js/party.js, which only the party server adds to the page.
import { Party, drawLobby, drawQR, cardAt, award } from '../../heist/src/party.js';
window.FlatParty = { Party, drawLobby, drawQR, cardAt, award };
