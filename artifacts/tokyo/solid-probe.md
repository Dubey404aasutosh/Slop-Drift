# FR-003 collision contract probe

Profile High 1280x720 · wheel height +0.65 m · 2026-12-02T21:27:53.601Z

**Gate:** every indexed solid is present in its collision bucket and answers 
`collideObstacle` at its own footprint; every prop declared `collides` owns an
answering solid inside its footprint; indexed solid count equals the collider count.

## Indexed solids

| Solids | In its bucket | Answer as self | Masked by a neighbour | No answer |
|---:|---:|---:|---:|---:|
| 9037 | 9037 | 8758 | 279 | 0 |

## Registered props

- footprints: **1163**, declared collidable: **214**, visual-only: **949**
- collidable footprints with an answering solid: **214**, failing: **0**
- visual-only footprints that happen to sit on a solid: **9** (informational)
- indexed solids: **9037**, `physicalCount` **9037**, `solidCount` **9037**, `registeredCollidable` **214**

## By category

| Category | Footprints | Declared collidable | With solid | Visual-only | Matched solids |
|---|---:|---:|---:|---:|---:|
| street-lamp | 817 | 0 | 0 | 817 | 0 |
| utility-pole | 190 | 190 | 190 | 0 | 203 |
| catenary-pole | 80 | 0 | 0 | 80 | 0 |
| corner-furniture | 41 | 0 | 4 | 37 | 5 |
| traffic-signal | 18 | 18 | 18 | 0 | 19 |
| meet-car | 7 | 0 | 5 | 2 | 6 |
| gateway-post | 6 | 6 | 6 | 0 | 9 |
| gantry-post | 4 | 0 | 0 | 4 | 0 |

## Solids that did not answer

- (959.9, -791.2) y 0 h 13.7: another solid answers here
- (1003.3, -349.5) y 0 h 6.2: another solid answers here
- (1001.4, -347.6) y 0 h 5.5: another solid answers here
- (1002.1, -347.1) y 0 h 5.5: another solid answers here
- (1002.7, -349) y 0 h 1.2: another solid answers here
- (1055.7, -336.3) y 0 h 5.5: another solid answers here
- (728.7, 246.9) y 0 h 6.2: another solid answers here
- (731.2, 245.5) y 0 h 5.5: another solid answers here
- (730.3, 244.5) y 0 h 5.5: another solid answers here
- (729.5, 246.6) y 0 h 1.2: another solid answers here
- (720, 235.8) y 0 h 5.5: another solid answers here
- (715.6, 232.5) y 0 h 5.5: another solid answers here
- (701.6, 227.3) y 0 h 6.2: another solid answers here
- (704.1, 225.2) y 0 h 5.5: another solid answers here
- (701.6, 224) y 0 h 5.5: another solid answers here
- (702.4, 226.9) y 0 h 1.2: another solid answers here
- (663.8, 218.1) y 0 h 6.2: another solid answers here
- (664.1, 215.5) y 0 h 5.5: another solid answers here
- (663.6, 215.5) y 0 h 5.5: another solid answers here
- (663.9, 217.4) y 0 h 1.2: another solid answers here
- (647, 216.6) y 0 h 5.5: another solid answers here
- (644.9, 216.8) y 0 h 5.5: another solid answers here
- (26, 72.1) y 0 h 6.2: another solid answers here
- (29.3, 71.7) y 0 h 5.5: another solid answers here
- (27.6, 69.2) y 0 h 5.5: another solid answers here
- (26.9, 72.3) y 0 h 1.2: another solid answers here
- (-1.1, -140) y 0 h 5.5: another solid answers here
- (-0.4, -143.1) y 0 h 5.5: another solid answers here
- (3.5, -160.1) y 0 h 5.5: another solid answers here
- (4.4, -163.5) y 0 h 5.5: another solid answers here
- (175.4, -682.5) y 0 h 5.5: another solid answers here
- (867.6, -802.1) y 0 h 6.2: another solid answers here
- (867.6, -804.8) y 0 h 5.5: another solid answers here
- (868.5, -804.6) y 0 h 5.5: another solid answers here
- (867.5, -802.8) y 0 h 1.2: another solid answers here
- (884.5, -801.9) y 0 h 5.5: another solid answers here
- (887.2, -801.2) y 0 h 5.5: another solid answers here
- (943.3, -740) y 0 h 6.2: another solid answers here
- (946, -741.1) y 0 h 5.5: another solid answers here
- (946.2, -739.4) y 0 h 5.5: another solid answers here

**Verdict: PASS**
