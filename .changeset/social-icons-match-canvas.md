---
'@lit-pigeon/renderer-mjml': patch
'@lit-pigeon/parser-mjml': patch
'@lit-pigeon/editor': patch
---

Make social icons on the canvas and in the sent email match.

Twitter now renders as X in the email, as it already did in the editor, and the canvas draws icons with the same slightly rounded corners the email has. Facebook, X and LinkedIn icons link to the address you gave them; MJML used to rewrite those into share-dialog links. The MJML parser reads the `x` icon back as Twitter.
