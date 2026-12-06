# Best One Line of Python — A Fractal Hiding in `&`

## The entry

```python
print('\n'.join(''.join('*' if x & y == 0 else ' ' for x in range(32)) for y in range(32)))
```

One line, no imports, no recursion — and it prints a Sierpinski triangle.

## What it does

For every cell `(x, y)` on a 32×32 grid, the line prints `*` exactly when
`x & y == 0`, i.e. when the two coordinates share no set bit in binary.
That single test is all it takes: the pattern of "no overlapping 1-bits"
*is* the Sierpinski triangle, so the fractal falls out of the binary
structure of the numbers themselves. The first row is solid (everything
ANDs to zero against `y = 0`), each following row carves out a
self-similar hole, and the whole picture emerges from one bitwise
operator and two nested comprehensions.

## How to run it

```sh
python3 -c "print('\n'.join(''.join('*' if x & y == 0 else ' ' for x in range(32)) for y in range(32)))"
```

Or run the entry program, which writes the one-liner to `entry.txt`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Why this line

It is surprising on a first read — a fractal from a bitwise AND, with no
recursion and no geometry anywhere in sight — and it is genuinely useful
as a teaching trick: it shows, in one expression, that bitwise
operations and fractal self-similarity are the same idea seen from two
sides. Every character earns its place.
