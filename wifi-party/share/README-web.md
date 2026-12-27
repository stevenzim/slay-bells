# Slay Bells

Four gruesome little Christmas games about **Mangles**, a cat with nine lives, and **Gouda**, a mouse who wants the cheese.

![Gouda runs off with the cheese, Mangles pounces and misses, and a one-ton fruitcake comes through the roof](clip.gif)

There are two ways to play:

- **[In your browser](https://stevenzim.github.io/slay-bells/)**, right now, for one or two players on one keyboard. Nothing to install.
- **[As a party on your own Wi-Fi](#the-wi-fi-party)**, for up to eight players, with everyone's phone as a controller. You run it on your computer.

It is very gory. Press **N** for the Nice mode, with stuffing and sweets instead of blood. The clip above shows the Nice mode.

## Play in the browser

**<https://stevenzim.github.io/slay-bells/>**

You need a computer with a keyboard and an up-to-date browser.

| Game | What you do | Players |
|---|---|---|
| **Cheese Heist** | A chase round a doll's house. Be the mouse, or the cat. | 1 or 2, keyboard |
| **Violent Night** | Throw axes from your mouse hole. | 1, mouse |
| **Twelve Maims** | Build a machine. Ruin a cat. | 1, mouse |
| **Cheese Heist 3D** | The same chase, with real fur. Loads about 8 MB. | 1 or 2, keyboard |

Keys in both Cheese Heists:

| | Run | Climb, hop | Use weapon, pounce |
|---|---|---|---|
| One player | A D or arrows | W S or arrows | Space |
| Two players, first | A D | W S | Space |
| Two players, second | Left Right | Up Down | Return or Enter |

P pauses, Esc goes back, M is the sound, F on the menu is full screen.

## The Wi-Fi party

The game runs on one computer, best on a big screen. The players scan a QR code and their phones become the controllers.
There is no app to install on the phones.

**You need**

- a computer, and phones in the same Wi-Fi
- [Node.js](https://nodejs.org) 22 or newer on the computer (the LTS installer from their site is fine)
- Google Chrome, if you have it. Otherwise your usual browser is used.

**Set it up**

1. Get the game. Either with git:

   ```sh
   git clone https://github.com/stevenzim/slay-bells.git
   cd slay-bells/wifi-party
   ```

   Or without: click the green **Code** button at the top of this page, then **Download ZIP**, and unpack it. Open a terminal,
   type `cd` and a space, drag the `wifi-party` folder into the window and press Return.

2. Start the party. There is nothing else to install or build:

   ```sh
   node party/server.mjs
   ```

   If you used git on a Mac, double-clicking `Start party.command` in the `wifi-party` folder does the same.

3. If the computer asks whether to allow incoming connections, click **Allow**. The phones need that.

**Play**

1. The game opens in its own window and shows a QR code. If no window opens, go to <http://127.0.0.1:2412> on that computer.
2. Everyone scans the code with their phone's camera and opens the page. Each player gets an animal and a name, and can change
   the name and the side, mouse or cat.
3. Anyone taps **Start the round**. If one side has nobody on it, the computer plays it. The last one standing wins.

Two more people can join on the keyboard: press 1 or 2 in the lobby. C in the lobby switches to the 3D version.
Keep the terminal open while you play. To stop, close it or press Ctrl+C.

**What it has been tested on**

The party has only been run on a Mac with an M1 chip. A group of us played it there with a mix of iPhones and Android phones, and that
worked well. It should also run on Intel Macs, Windows and Linux, but nobody has tried yet. If you do,
[tell me how it went](https://github.com/stevenzim/slay-bells/issues).

**If something does not work**

- **The page does not open on a phone.** The phone and the computer must be in the same Wi-Fi. Guest networks often keep devices
  apart. If it still fails, switch on a hotspot on one phone and connect everything to that. A new QR code appears by itself.
- **A phone goes dark during the game.** Set its screen lock to a few minutes. A phone that drops out gets the same animal back
  when its page is open again.
- **`node` is not found.** Install Node.js, then open a new terminal.

**Is it safe?** The party makes no connection to the internet. While it runs, devices in the same Wi-Fi can reach one small page
on your computer, and they need the four-letter code to join. Use it at home, not in a public Wi-Fi.

## The code

Everything is plain JavaScript. The source is in [`wifi-party`](wifi-party), with [notes on what is where](wifi-party/README.md).
The other files here are the website, which is built from it.

## Want to make it better?

Please do! New weapons, new ways to flatten a cat, fixes, translations, or just an idea: all welcome.

- **An idea or a bug:** [open an issue](https://github.com/stevenzim/slay-bells/issues).
- **A change to the game:** fork the repo, make the change in [`wifi-party`](wifi-party), and open a pull request. The files outside that
  folder are built from it, so changes there would be overwritten. For something big, open an issue first so we can talk about it.

New gags should work in the Nice mode too. The characters are our own, so please bring only art and sounds that are free to use.

## Licence

The code is under the [MIT licence](LICENSE), so use it, change it and share it as you like. The models and textures of the 3D game
are CC0 from [Poly Haven](https://polyhaven.com), and its 3D library is [three.js](https://threejs.org). Details are in
[CREDITS.md](CREDITS.md).
