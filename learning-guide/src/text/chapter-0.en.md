<!-- skrá: chapter-0.html -->

# 0. What is a web page made of?

## About this chapter

Imagine that you are looking at a painting online. Next to the picture is a small frame with a heading and a short tip. We call a separate part of a page like this a **card**.

> **Stattu langt frá** (Stand far away)
>
> Sjáðu hvernig græna skikkjan liggur eins og lína þvert yfir myndina. (See how the green robe runs like a line across the picture.)

How does the computer know that the first line is a heading? What decides the colour of the frame? And how do you get more space between the text and the frame without changing the text?

We look at one question at a time. At the end you will read the lines that control the look of the card on your own.

### What do you need to know first?

It is enough that you can read this page. You do not need to install a program or write anything. In the exercise you compare two examples here in the text.

### What will you know afterwards?

- You can point out the words that appear on the card and the signs that give them a role.
- You can find the setting that controls the space inside the frame.
- You can explain why it can take more than one file to show a single page.

### New words

| Word | Meaning in this chapter |
|---|---|
| Browser | A program you use to look at web pages. |
| Code | Text that follows certain writing rules so that programs can read it. |
| File and folder | A file holds data, such as text. A folder holds files and other folders. |
| HTML | A way to mark which role the content of a page has. |
| CSS | A way to describe how the content looks. |
| Class | A name you can give to more than one part of a page, to select them together. |
| JavaScript | A programming language that can be used, for example, to make a page react when you press a button. |

<!-- id: s-welcome -->

## What is this project?

You are on a learning site. Here we look at how another website was made. That website presents an imaginary exhibition of a real painting, *The Young Emir Studying* by Osman Hamdi Bey.

The author made two versions of the exhibition website. In both, the visitor should see the same painting and the same cards. To set the look, the author used two collections of ready-made CSS rules. One is called **Tailwind CSS** and the other **Bootstrap**.

We begin by reading one rule that we write ourselves. When you know what it does, it is easier to see how much work the ready-made rules save you.

<!-- id: s-how -->

## How to read the guide

When you see text like `<p>Halló</p>`, you are looking at the code. A visitor to the page only sees the word **Halló**. The signs on each side tell the browser that the word is in a paragraph.

Every concept has ten parts in the same order.

1. **What is it?** Here you get the meaning of the word.
2. **What is it like?** Here we connect the word to something familiar.
3. **Why do we need it?** Here you see which task we want to solve.
4. **See it.** Start by looking at the result.
5. **The code.** Read the whole example once.
6. **The code, piece by piece.** Find each piece in the example as you read its explanation.
7. **What if you change it?** Guess first, then read what changes.
8. **Common mistake.** Here you see what can confuse you and how to check it.
9. **Remember this.** Try to say the main point in your own words.
10. **Read more.** Here is optional further reading in English from MDN, a learning site about web technology.

Press a word with a dotted line below it to see an explanation. Press outside the explanation, or Escape on the keyboard, to close it.

<!-- id: s-browser -->

## Web page and browser

### 1. What is it?

A **web page** is what you look at when you open a certain address on the internet. The address is called a **URL**. A website can be one page or many linked pages.

The **browser** is the program that fetches the content and shows it. Safari, Chrome and Firefox are examples of browsers.

### 2. What is it like?

In a library you use a shelf number to find a book. On the internet the browser uses an address to find content.

### 3. Why do we need it?

The exhibition website keeps text and pictures in separate files. The browser reads the description of the page, fetches the pictures and puts the content together on the screen.

### 4. See it

Look at the top of the browser window. There is a field that shows the address, sometimes shortened. Below it you see the page itself. If you go to another page in the same window, the content changes, but you are still in the same browser.

### 5. The code

Here we first look at the address that leads to the project. We look at the code that the browser finds there later.

<<code>>

### 6. The code, piece by piece

| Part | What does it tell the browser? |
|---|---|
| `https://` | Fetch the content over an encrypted connection. That means the data is transformed on its way so that outsiders cannot easily read it. |
| `nizlouzir-alt.github.io` | This is the name of the place on the internet that the browser should contact. |
| `/young-emir-exhibition/` | Look for the exhibition project at this place. |

### 7. What if you change it?

If you leave out the last part, you ask for the front page of the place. Completely different content could appear there, or a message that the page was not found.

### 8. Common mistake

Google Search and Chrome can seem to be the same thing when a search opens as soon as you start Chrome. You can also open Google Search in Safari. Then you use the same search service in another browser.

### 9. Remember this

The address tells the browser where to fetch the content you see on the screen.

### 10. Read more

[MDN – How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)

<!-- id: s-files -->

## Files and folders

### 1. What is it?

A **file** holds, for example, one picture or some text. A **folder** can hold many files and other folders. A **file path** describes the way to a certain file.

### 2. What is it like?

Imagine that you are in an exhibition room. The directions "leave the room and go into the picture store" only work if you know which room you start in.

### 3. Why do we need it?

The file that describes the page has to point to the painting. If the picture is in another folder, the browser needs directions to find it.

### 4. See it

In the main folder `young-emir-exhibition` there are two folders that matter to us.

| Folder | What is in it? |
|---|---|
| `emir-tailwind` | `index.html`, the file that describes the page. We start here. |
| `assets` | The folder `images`. Inside it is the picture `osman-hamdi-bey.jpg`. |

<<demo: files>>

The ending after the last full stop indicates the type of file. Here `.html` is a web page file and `.jpg` is a picture file.

### 5. The code

This is the way from the folder that holds `index.html` to the picture.

<<code>>

### 6. The code, piece by piece

1. `../` goes up one folder, from `emir-tailwind` to the main folder.
2. `assets/` goes into the folder `assets`.
3. `images/` goes from there into the folder `images`.
4. `osman-hamdi-bey.jpg` selects the picture file.

The slash `/` separates the steps along the way.

### 7. What if you change it?

If you leave out `../`, the browser looks for `assets` inside `emir-tailwind`. In our example the folders are side by side. The picture is therefore not found there.

### 8. Common mistake

It is easy to start counting from the main folder. First find the file that points to the picture, and start in the folder that holds it.

### 9. Remember this

To read a path that begins with `../`, you first need to know which folder you are in.

### 10. Read more

[MDN – Dealing with files](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files)

<!-- id: s-html -->

## HTML gives the text a role

### 1. What is it?

**HTML** is a markup language that we use to mark the content of a web page. We put marks around text to say, for example, "this is a heading" or "this is a paragraph".

### 2. What is it like?

In a manuscript, an editor can mark a line as a heading before anyone decides which typeface to use.

### 3. Why do we need it?

Our card has two sentences. The {{browser|browser}} needs to know which one introduces the content and which one explains it. Programs that read pages aloud can also use these marks to find headings.

### 4. See it

<<demo: plain>>

The first line is the heading of the card. The second line is a paragraph below it.

### 5. The code

Simplified example

<<code>>

### 6. The code, piece by piece

| Piece | Meaning |
|---|---|
| `<h3>` | Here a third-level heading begins. The main heading of the page is on the first level, a section heading is on the second, and a card within the section is on the third. |
| `Stattu langt frá` | These words appear on the screen. |
| `</h3>` | The slash says that the heading ends here. |
| `<p>` | Here a paragraph begins. The letter comes from the word *paragraph*. |
| `</p>` | Here the paragraph ends. |

### 7. What if you change it?

In your mind, replace "Stattu langt frá" with "Gakktu nær" (Step closer). The words change. The new words are still a heading, because the same marks stand around them.

### 8. Common mistake

The number in `h3` can look like a text size. It shows where the heading belongs in the structure of the page. We set the size separately with CSS.

### 9. Remember this

HTML tells the browser which role each part of the content has.

### 10. Read more

[MDN – HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)

<!-- id: s-element -->

## HTML tags and HTML elements

### 1. What is it?

A **tag** is the part of the code that begins with `<` and ends with `>`. An **element** is the whole that the tags mark out. In our example it reaches from the opening tag to the closing tag and includes everything in between.

### 2. What is it like?

Think of brackets around a few words. The opening bracket and the closing bracket show the limits. You can also put brackets around a longer text that contains its own pair of brackets.

### 3. Why do we need it?

We want one frame around both the heading and the paragraph. That is why we put both elements inside one larger element. For this we use `div`, which keeps content that belongs together in one place.

### 4. See it

In `<p>Halló</p>` there are two tags, `<p>` and `</p>`. The whole line is one paragraph. In the next example there are three elements. Try to find them before you read the table.

### 5. The code

Simplified example

<<code>>

### 6. The code, piece by piece

| Piece | Meaning |
|---|---|
| `<div>` | Here the group that becomes a card begins. |
| `<h3>Stattu langt frá</h3>` | The first element inside the group is the heading. |
| `<p>…</p>` | The second element is the paragraph. The dots here in the table stand for the text. |
| `</div>` | Here the group ends. Both elements are inside it. |

<<demo: outline>>

### 7. What if you change it?

In your mind, move `</div>` up above the paragraph. Then only the heading is inside the group. If you later put a frame on the group, the paragraph ends up outside it.

### 8. Common mistake

The indentation, the empty space at the start of lines two and three, helps us read the code. It is the tags that decide what is inside the group. Follow them if you are in doubt.

### 9. Remember this

The tags show the limits, and the element is the whole.

### 10. Read more

[MDN – Basic HTML syntax](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax)

<!-- id: s-attribute -->

## Extra information in HTML (attribute)

### 1. What is it?

Sometimes the browser needs to know more about an element than its role. Then we write extra information in the {{tag|opening tag}}. Each such setting is called an **attribute**. Here it has a name and a value, which is what we choose for the setting.

### 2. What is it like?

On a doorbell there is a name that the visitor reads. The wiring behind the button decides which flat it rings in.

### 3. Why do we need it?

A **link**, for example, is text you can press to go to another page. We need to choose both what the link says and where it leads.

### 4. See it

<<demo: link>>

The visitor reads "Meira um listamanninn" (More about the artist). When the visitor presses the words, the browser should open a page about the artist. In this example we assume that the page is in the same folder.

### 5. The code

Simplified example

<<code>>

### 6. The code, piece by piece

| Piece | Meaning |
|---|---|
| `<a` | The beginning of a link tag. The space after a separates the name from the setting. |
| `href` | The name of the setting that says where the link leads. |
| `=` | Connects the name to the value that follows. |
| `"listamadurinn.html"` | The quotation marks show where the value begins and ends. Here it is the name of the file to open. |
| `>` | Now the opening tag is complete. |
| `Meira um listamanninn` | The words that the visitor sees and can press. |
| `</a>` | Here the link ends. |

### 7. What if you change it?

Change only the visible words to "Um málarann" (About the painter). The visitor sees new wording but still goes to the same page. If you change only the value after `href=`, you can send the visitor elsewhere without the text changing.

### 8. Common mistake

If a link looks right but opens the wrong page, read what stands between the quotation marks. That is where you find the destination.

### 9. Remember this

In a link, `href` says where you go, and the text between the tags says what you see.

### 10. Read more

[MDN – HTML attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)

<!-- id: s-css -->

## CSS controls the look

### 1. What is it?

**CSS** is a language that we use to describe the look of a web page. One CSS rule answers two questions. Which elements should be selected? What should they look like?

### 2. What is it like?

In an exhibition catalogue a designer could write "Make all card headings brick red." The first half selects the text and the second half describes the colour.

### 3. Why do we need it?

We want to be able to change the colour of many headings at once. To do that, we can write one rule that selects all third-level headings.

### 4. See it

Think of the heading "Stattu langt frá" in black. After the change, the same words are brick red. The paragraph below keeps its colour.

<<demo: heading-colour>>

We assume that the browser has fetched both the {{html|HTML}} and the CSS for the page. The examples only show the part we are looking at each time.

### 5. The code

Simplified example

<<code>>

### 6. The code, piece by piece

| Piece | Meaning |
|---|---|
| `h3` | This is called a selector. It selects all HTML elements of the type h3. |
| `{` | Here the settings for the selected elements begin. |
| `color` | We are going to set the colour of the text. |
| `:` | The value we choose comes next. |
| `#9f3420` | A colour code for brick red. Here six letters and digits form three pairs for red, green and blue. |
| `;` | Here this setting ends. |
| `}` | Here the rule ends. |

### 7. What if you change it?

If you replace `h3` with `p` in this one rule, the red colour moves to the paragraphs. If you keep `h3` but write `blue` instead of the colour code, the headings become blue.

### 8. Common mistake

In HTML we write `<h3>`. In CSS we write just `h3` when we select this type of heading. The angle brackets belong to the HTML tag.

### 9. Remember this

First read what stands before the curly bracket to find what the rule selects, and then what stands inside the brackets to find what it does.

### 10. Read more

[MDN – What is CSS?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS)

<!-- id: s-property -->

## What should be set, and to which value?

### 1. What is it?

In CSS, the thing you set is called a **property**. What you choose for the property is called a **value**. In `color: blue;`, colour is the property and blue is the value.

### 2. What is it like?

When you choose a text size in a word processor, "text size" is the name of the setting. The number you choose is the value.

### 3. Why do we need it?

Now we want to set three things on the same card. The background should be beige, the frame should be dark, and there should be some empty space inside it.

### 4. See it

Start at the outer edge of the card. That is where the frame is (`border`). On the way in to the text you cross an empty area (`padding`). The colour you see in that area is the background colour (`background-color`).

<<demo: card>>

To describe a length, we use a unit called a pixel here, shortened to `px`. A larger number means a greater length.

### 5. The code

Simplified example

<<code>>

### 6. The code, piece by piece

| Piece | Meaning |
|---|---|
| `div` | Selects all div groups. There is only one in this small example. |
| `background-color: #e4d6b5;` | Gives the card a beige background. |
| `border` | Sets the frame. Here the value consists of three parts. |
| `2px` | The frame is two pixels thick. |
| `solid` | The line is unbroken. |
| `#1e1a16` | The line is dark brown. |
| `padding: 24px;` | Adds 24 pixels of empty space inside the frame on all four sides. |

### 7. What if you change it?

Change only `2px` to `6px`. The frame gets thicker. Instead, change `24px` to `6px`. Then the content moves closer to the frame, but the line keeps its thickness.

### 8. Common mistake

If you want more space inside the frame, look for `padding`. It is easy to confuse it with `margin`, which controls the space outside the frame.

### 9. Remember this

To the left of the colon you see what is set, and to the right which value was chosen.

### 10. Read more

[MDN – CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)

<!-- id: s-pixel -->

## Two ways to measure space, px and rem

### 1. What is it?

A **pixel** (`px`) is a unit of length in {{css|CSS}}. **rem** is also a unit of length. Its size depends on the text size that is set on the root element of the page, `html`. That element holds the whole page.

### 2. What is it like?

You can describe the width of a shelf in centimetres, or say that it is three books wide. If you switch to another reference book, the second measurement changes. In CSS, the root text size is the reference for `rem`.

### 3. Why do we need it?

Sometimes we want the space to grow when the root text size grows. With `rem` we can connect these two sizes.

### 4. See it

If the root text size is 16 pixels, `1rem` equals 16 pixels. Half a rem is then 8 pixels. One and a half rem is therefore 16 + 8, or 24 pixels.

<<demo: rem>>

### 5. The code

Simplified example

<<code>>

### 6. The code, piece by piece

| Piece | Meaning |
|---|---|
| `padding` | Both lines set the space inside the frame. Choose one of them for the CSS rule. |
| `24px` | The space is 24 CSS pixels. |
| `1.5rem` | The space is one and a half times the root text size. In code there is a full stop between 1 and 5. |

### 7. What if you change it?

If the root text size goes from 16 to 20 pixels, `1.5rem` equals 30 pixels. The other way still gives 24 CSS pixels.

### 8. Common mistake

The heading itself can be 32 pixels in size. You still use the root text size of the page when you work out `rem`. Zooming in the browser can also make both measurements look larger on the screen.

### 9. Remember this

To turn rem into CSS pixels, multiply the number in front of rem by the root text size of the page in pixels.

### 10. Read more

[MDN – CSS values and units](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units)

<!-- id: s-class -->

## A class connects chosen elements to a style rule

### 1. What is it?

A **class** is a name you give to one or more {{element|HTML elements}}. You can then use the name in CSS to select exactly those elements.

### 2. What is it like?

Think of folders with a green sticker. You can ask someone to fetch all the folders with the green sticker, even if they are on different shelves.

### 3. Why do we need it?

The rule for `div` above would also colour other groups on a larger page. We only want to colour the groups that are meant to be exhibition cards.

### 4. See it

Imagine two groups. One contains "Stattu langt frá" and the other "Opnunartímar" (Opening hours). We give only the first one the name `spjald` (card). It alone gets a beige background.

<<demo: class>>

First you see the HTML. After it comes the CSS rule that selects the group.

### 5. The code

Simplified example

<<code>>

<<code>>

### 6. The code, piece by piece

| Piece | Meaning |
|---|---|
| `class` | A setting in the opening tag that holds class names. |
| `"spjald"` | The name we chose. We could also have chosen another name. |
| `<div>Opnunartímar</div>` | The class is missing here. This group is therefore not selected. |
| `.spjald` | The dot tells CSS to look for a class. The word after it says which class. |
| `background-color: #e4d6b5;` | Gives all selected elements a beige background. |

### 7. What if you change it?

If you change the second opening tag to `<div class="spjald">`, the opening hours get the same background. You do not need a new CSS rule.

### 8. Common mistake

If the colour does not appear, compare `class="spjald"` and `.spjald`. The name must be the same in both places. The dot belongs only in the CSS selector.

### 9. Remember this

HTML gives the element a class, and CSS can select it with a dot and the class name.

### 10. Read more

[MDN – class](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/class)

<!-- id: s-javascript -->

## JavaScript and reactions to what you do

### 1. What is it?

**JavaScript** is a programming language. With it we can write instructions for what the page should do when something happens. This is called an **event**. One example is when you press a button.

### 2. What is it like?

A reading lamp has a switch. To understand how it works, you need to know which switch you touch, what you do to it and which light comes on.

### 3. Why do we need it?

On the exhibition website we want to be able to hide a list of links until a visitor wants to see it. Such a list is called a menu. Here we look at how a button can be connected to an action that opens a menu.

### 4. See it

First you see a button labelled "Valmynd" (Menu). You press it. Then the links appear. Now look for three things in the line below. Where is the button, where is it pressed, and what should happen then?

<<demo: menu>>

### 5. The code

Simplified example

<<code>>

### 6. The code, piece by piece

| Piece | Meaning |
|---|---|
| `button` | A name that the author of the code has already connected to the button. |
| `.` | Connects the button to what we are going to do with it. |
| `addEventListener` | Asks the browser to watch for a certain event on the button. |
| `( )` | Inside the brackets we state two things, separated by a comma. |
| `"click"` | The event we are waiting for. It can also happen when someone activates a button with the keyboard. |
| `openMenu` | The name of an action that the author has written elsewhere. That action opens the menu. |
| `;` | Marks the end of the instruction. |

### 7. What if you change it?

If another action called `showPainting` has been written to show the painting, we can put that name in place of `openMenu`. The same button then shows the painting when it is pressed.

### 8. Common mistake

This one line is not enough on its own. The browser must already know which button `button` refers to and which instructions `openMenu` contains. It does not understand the action from the English name alone.

### 9. Remember this

Read the line like this in your mind: "When someone activates this button, carry out the action openMenu."

### 10. Read more

[MDN – What is JavaScript?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)

<!-- id: s-terminal -->

## Commands in the Terminal

### 1. What is it?

The **Terminal** is a program where you can give the computer instructions by typing text. One such line of instructions is called a **command**.

### 2. What is it like?

Instead of choosing a task from a menu in a program, you can type the name of the task and say where it should be done.

### 3. Why do we need it?

In this project, a {{css|CSS}} file has to be created from the rules the author chose. The author has already defined the task and named it `build`. A program called `npm` can start the task.

### 4. See it

The author works in the main folder of the project on their computer. They type the command in the Terminal and press Enter. When the task is done, the browser can read the CSS file that was created.

Here you only need to read the command. Chapter 2 covers how to install the tools.

### 5. The code

Simplified example

<<code>>

### 6. The code, piece by piece

| Piece | Meaning |
|---|---|
| `npm` | The program that receives the request. |
| `run` | Asks the program to start a defined task. |
| `build` | The name of the task in this project. |
| `--prefix` | Says that the next part names the folder to use. |
| `emir-tailwind` | The folder where npm should look for the description of the task. |

### 7. What if you change it?

If the last word becomes `emir-bootstrap`, npm uses the description in the folder of the other version. Tasks with the same name can contain different instructions.

### 8. Common mistake

If the folder is not found, check where you start, just as in the example with the picture file. Here we assume that both folders are inside the folder you are working in.

### 9. Remember this

The command says which program should do which task, and where it finds the project.

### 10. Read more

[MDN – Command line crash course](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line)

<!-- id: s-card -->

## Exercise – How does text become an exhibition card?

### 1. What do you practise here?

You practise finding the line that controls the space between the frame and the text. At the end you compare it with two shorter ways to choose the same space.

### 2. What is what on the screen?

First you see the HTML for the card. After it come two CSS rules, A and B. Imagine that we use one at a time with the same HTML code.

This is a reading exercise. You do not need an editor, and there is nothing you need to click. In your mind, follow the left edge of the card, from the frame to the first letter of "Stattu".

### 3. Do this

1. Find the words "Stattu langt frá" in the HTML. Look at which tags stand on each side of them.

<<code>>

2. Now find `class="spjald"` in the first line. Follow the group to `</div>` in the last line. Which text ends up inside the frame?

3. Read rule A. Find the name from the HTML after the dot. Then find both numbers that end in `px`. Which of them describes the thickness of the line?

**A · The first version**

<<code>>

4. Compare rule B with A, line by line. Find the only value that changed.

**B · The second version**

<<code>>

5. Choose A or B before you read on. On which card does the word "Stattu" begin further from the left frame?

### 4. What should you notice?

**Card B has more space.** Both the heading and the paragraph are inside the same frame. Imagine that the left frame stays still and that the text has no other space on its left.

<<demo: a-and-b>>

| What you look at | A | B |
|---|---|---|
| Thickness of the frame | 2 pixels | 2 pixels |
| Space from the inner edge to the text on the left | 8 pixels | 24 pixels |
| Background | Beige | Beige |

The first letter therefore moves 16 pixels to the right. If the total width of the card is fixed, there is also less room for the words in each line. The paragraph could then take up more lines.

### 5. Why did it happen?

We only changed `padding`. When one value follows this setting, it applies to the top, right, bottom and left. We looked at the left side to make the change easier to see.

**How is this connected to Tailwind and Bootstrap?**

In rule B we chose the name `spjald` ourselves and wrote three settings for it. Now we look at how to choose ready-made rules by putting more {{class|class names}} in the same opening tag. Spaces between the names keep them apart.

Here are two possible first lines for the HTML example. The heading, the paragraph and the closing tag stay the same. Each line assumes that the right CSS from the project is available.

**Tailwind**

<<code>>

**Bootstrap**

<<code>>

| What do we want to choose? | Our own CSS | Tailwind | Bootstrap |
|---|---|---|---|
| Beige background | `background-color: #e4d6b5;` | `bg-plaster` | `bg-plaster` |
| Frame | `border: 2px solid #1e1a16;` | `border-2` chooses the thickness and `border-ink` the colour | `card` gives the card a frame. Its look depends on the settings of the project. |
| 24 pixels of inner space with a root text size of 16 pixels | `padding: 24px;` | `p-6` | `p-4` |

In these names, `bg` stands for background and `p` for inner space. The colours `plaster` and `ink` were defined specially for the exhibition website.

Why are the numbers different? Each system has its own list of spacing sizes. The number in the class name chooses a size from that list. In these examples, both `p-6` in Tailwind and `p-4` in Bootstrap choose the size `1.5rem`. With a root text size of 16 pixels that gives 24 pixels.

### 6. Test yourself

**Question** · You want to keep the dark frame on card B but reduce the space inside it to 12 pixels. Which line do you change, and what should it look like?

**Answer** · Write `padding: 12px;` instead of `padding: 24px;`. The line that begins with `border` stays the same, because it controls the look of the frame itself.

<!-- id: recap-0 -->

## Summary and questions

The browser fetches files and shows their content together on one page. HTML says which words are a heading and which words are a paragraph. With a class we can select the whole group in CSS and give it a background, a frame and inner space.

JavaScript can connect a button to an action. The command in the Terminal comes earlier in the work, when the author prepares the files that the browser will read.

### 1. You want to change "Stattu langt frá" to "Gakktu nær" but keep the colour. Where do you do it?

**Answer** · In the HTML. Replace the words between `<h3>` and `</h3>`. The CSS rule that selects the heading still applies.

### 2. Which part does the rule `.spjald` select in `<div class="spjald"><p>Halló</p></div>`?

**Answer** · It selects the whole `div` element that has the class `spjald`. If you put a frame on it, the frame also surrounds the paragraph inside it.

### 3. You see `padding: 24px;` and `padding: 1.5rem;`. Do they always give the same space?

**Answer** · They give the same space when the root text size is 16 pixels. If it is 20 pixels, the first setting gives 24 pixels and the second gives 30 pixels.

In the next chapter we look at how ready-made CSS rules are put together in collections such as Tailwind and Bootstrap. You already know one example of what such collections help you do.
