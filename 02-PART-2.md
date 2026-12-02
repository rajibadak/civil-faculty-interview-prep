# Part 2 — Structural Analysis, RCC Design, Steel Design

Continues from `01-PART-1.md`. Strength of Materials ended with the elastic theory of one member. This part starts where a faculty interview moves next: a structure made of many members, then the Indian codes that turn those forces into sections.

Nothing here claims that a named university asked the question. Clause numbers are the established locations in IS 456:2000 and IS 800:2007. Amendments exist. Before the interview, open the amended code and read any clause you intend to quote. Do not quote a clause number you have not seen.

Sign convention used for every indeterminate-beam answer in this file, unless a question says otherwise: **clockwise moment and clockwise rotation are positive.** Hogging at an intermediate support of a usual continuous beam is then positive on the right-hand member end and negative on the left-hand member end. When the final sentence is spoken, also say “hogging” or “sagging”, so a difference in the panel’s sign convention does not look like a wrong moment.

---

# H. Structural Analysis

High-priority ideas: determinate or indeterminate, degree of static and kinematic indeterminacy, why a support settlement stresses an indeterminate frame and not a determinate one, fixed-end moments, moment distribution including a far end that is pinned, sway, the three-moment theorem, an influence line, and plastic collapse of a beam and a portal. Advanced: flexibility and stiffness, at the level a teacher needs in order to explain what the software is doing.

## H1. What is the difference between structural analysis and strength of materials?

**Speak this.** Strength of materials gives the stress and the deformation of one member once the internal forces are known. Structural analysis finds those internal forces, and the joint displacements, for a system of members. Design, whether IS 456 or IS 800, starts after the factored forces are known. If I am asked to “design a beam” before the span, the supports and the load are known, I say that the analysis has not been stated yet.

**The sentence that decides the method.** If every reaction and every internal force can be found from equilibrium alone, the structure is statically determinate. If not, it is statically indeterminate, and equilibrium must be supplemented by compatibility of displacement.

## H2. Why does a temperature change, or a support settlement, produce forces in some structures and not in others?

**Speak this.** In a statically determinate structure, a temperature change, a lack of fit, or a support settlement produces displacement and no internal force, provided the supports can move as the determinate model assumes. In a statically indeterminate structure the same effects produce forces, because the redundant restraints prevent the free movement. A simply supported beam settles at one end and the beam rotates as a rigid body: no bending moment from the settlement. A fixed-ended beam whose one end settles develops end moments of 6 E I Δ / L².

**Site meaning.** A continuous bridge girder on a pier that settles is not “just a beam that tilted.” The hogging and sagging change. A determinate truss with one member fabricated too short develops no force until it is forced into the joints; once forced in, the lack of fit is a real load case. I would never tell a student that settlement is always safe because “the structure adjusts.”

## H3. How do you count static indeterminacy?

**Speak this.** I count unknown forces, subtract the independent equilibrium equations, and then subtract internal releases. I also look at the arrangement. A zero result is determinate only if the structure is stable. A negative result means a mechanism.

**Plane truss.** Each joint has two equilibrium equations.

Ds = m + re − 2 j

m is the number of members, re is the number of independent external reaction components, j is the number of joints.

**Space truss.**

Ds = m + re − 3 j

**Rigid-jointed plane frame, axial force included.**

Ds = 3 m + re − 3 j − rr

rr is the number of releases. An internal hinge in a beam releases one moment. A hinge where n members meet, and the hinge releases every one of those connections, releases n − 1 moments, because one continuous rotation is still a single joint unknown.

**Rigid-jointed space frame.**

Ds = 6 m + re − 6 j − rr

**Standard results I will say without looking at a formula.**

| Structure | Ds | Remark |
| --- | --- | --- |
| Simply supported beam | 0 | Pin plus roller |
| Propped cantilever | 1 | One extra vertical reaction |
| Fixed-ended beam | 3 | Six reactions, three equilibrium equations |
| Fixed-ended beam if axial deformation is ignored | 2 | The two end moments are the redundants; shears follow from equilibrium |
| Two-span beam, simple supports | 1 | Three vertical reactions, two beam equations, if axial is ignored |
| Single-bay portal, fixed feet | 3 | |
| Single-bay portal, pinned feet | 1 | |
| Plane building frame, fixed feet, no releases | 3 × bays × storeys | Rectangular grid only |

**Worked count.** Two-storey, two-bay plane frame, fixed bases, no hinges. Columns: 3 lines × 2 storeys = 6. Beams: 2 bays × 2 storeys = 4. So m = 10. Joints: 3 base + 3 at the first floor + 3 at the roof = 9. Each fixed base provides 3 reactions, so re = 9.

Ds = 3×10 + 9 − 3×9 = 12.

The shortcut 3 × 2 bays × 2 storeys = 12 matches. I use the shortcut only for a rectangular building frame with fixed feet. I use the full count if a base is pinned or a beam contains a hinge.

**Follow-up.** A truss satisfies m = 2 j − 3 and is still unstable. The count is necessary, not sufficient. Two panels can be braced with the diagonals placed so that one panel is a mechanism and another is locally indeterminate. I look at the drawing after I finish the arithmetic.

## H4. How do you count kinematic indeterminacy?

**Speak this.** Kinematic indeterminacy is the number of independent joint displacement unknowns. It is the size of the stiffness problem.

Each free joint of a plane frame has three possible displacements: two translations and one rotation. Each external restraint removes one.

With axial deformation included:

Dk = 3 j − re

With axial deformation neglected, each inextensible member removes one axial degree of freedom, for an ordinary frame in which those constraints are independent:

Dk = 3 j − re − m

**The same two-storey, two-bay frame.**

With axial deformation: Dk = 3×9 − 9 = 18.

Neglecting axial deformation: Dk = 27 − 9 − 10 = 8.

Those 8 are the rotations of the six joints above the foundations, plus one independent sway at each of the two floors. That is the model used in ordinary moment distribution of a building: inextensible members, floor sway as one unknown per storey.

**Plane truss.** Each joint has two translations. Dk = 2 j − re.

**Follow-up.** Which count does a commercial frame program use? The stiffness method, with joint displacements as unknowns. Axial deformation is usually included. The program does not “choose moment distribution.” Moment distribution is a hand form of the stiffness method in which the joint rotations are relaxed one at a time.

## H5. Fixed-end moments and the stiffness used in moment distribution.

**Speak this.** A fixed-end moment is the moment at the end of a member when both ends are held against rotation and the member is loaded or displaced. Moment distribution starts from those moments and then releases the joints that are not really fixed.

For a prismatic member, clockwise positive:

| Case | Moment |
| --- | --- |
| Uniform load w | w L² / 12 at each end, hogging: negative at the left end, positive at the right end |
| Point load P at midspan | P L / 8 at each end, hogging |
| Point load P at distance a from the left end and b from the right end, a + b = L | Left end P a b² / L², right end P a² b / L², both hogging |
| One end settles transversely by Δ, ends not rotated, chord rotation Δ/L | 6 E I Δ / L² at each end |
| Far end pinned, uniform load, moment at the fixed near end | w L² / 8, and zero at the pin |

**Stiffness and carry-over, derived rather than recited.**

Slope-deflection, no chord rotation:

M_near = (2 E I / L) (2 θ_near + θ_far)

M_far = (2 E I / L) (θ_near + 2 θ_far)

Hold the far end fixed, θ_far = 0, and impose θ_near. Then M_near = 4 E I θ / L and M_far = 2 E I θ / L. Stiffness is 4 E I / L. Carry-over factor is 1/2.

If the far end is pinned, M_far = 0, so θ_far = −θ_near / 2. Then M_near = 3 E I θ / L. Stiffness is 3 E I / L. Carry-over to a pinned end is zero, because that end cannot hold a moment.

Distribution factor of a member at a joint = stiffness of that member / sum of stiffnesses of members meeting at the joint.

A cantilever is not distributed. Its end moment, P L or w L² / 2, is applied to the joint as a fixed moment, and its stiffness in the plane of the cantilever bending is taken as zero in the distribution among the other members, because the free end cannot develop the extra moment that a stiffness assumes. Say that carefully if asked. The cantilever moment itself is not zero.

## H6. Numerical — moment distribution, load on one span only.

**Given.** Continuous beam ABC. AB = BC = 4 m. Uniform load 16 kN/m on AB only. A and C are simple supports. B is continuous. E I is constant. No settlement.

**Why the short stiffness is used.** A and C cannot hold moments, so the stiffness of each span at B is 3 E I / L, not 4 E I / L. The two stiffnesses are equal. Distribution factors at B are 1/2 and 1/2. Carry-over to A and to C is zero.

**Fixed-end moment at B from span BA**, far end pinned: w L² / 8 = 16 × 16 / 8 = 32 kN·m hogging.

Span BC is unloaded. Its fixed-end moment is zero.

**Signs at joint B, clockwise positive.** Hogging at the right-hand end of BA is clockwise, so FEM of BA at B is +32 kN·m. FEM of BC at B is 0. The joint is unbalanced by +32 kN·m.

Distribute −16 kN·m to BA and −16 kN·m to BC.

**Final joint moments.** Both are 16 kN·m hogging. Equilibrium at B: +16 from member BA and −16 from member BC, sum zero.

**Moment within span AB.** Simply supported moment at midspan = w L² / 8 = 32 kN·m sagging. The end-moment diagram on AB is a straight line from 0 at A to 16 kN·m hogging at B, so the hogging ordinate at midspan is 8. Net midspan moment = 32 − 8 = 24 kN·m sagging.

**The point to say aloud.** The support moment is not w L² / 8. That value was only the starting fixed-end moment. Distribution cut it to 16 kN·m because the other span was unloaded and had to be twisted by the joint.

**Follow-up, equal loads on both equal spans.** The two fixed-end moments at B are equal and opposite and already balance. Distribution is zero. Support moment = w L² / 8 hogging. For a 6 m span and 10 kN/m, that is 45 kN·m. This matches Clapeyron’s theorem below. If a candidate distributes for ten cycles on a symmetric beam, the candidate has not seen the balance.

## H7. Three-moment theorem, with the same check.

**Speak this.** Clapeyron’s theorem of three moments relates the support moments of two adjacent spans of a continuous beam. For constant E I, no settlement, and sagging free bending-moment area taken as positive, the form I use is:

M_A L1 + 2 M_B (L1 + L2) + M_C L2 + 6 a1 x1 / L1 + 6 a2 x2 / L2 = 0

a1 is the area of the free, simply supported bending-moment diagram on the left span. x1 is the distance of its centroid from the outer left support A. The same applies to span BC, with x2 measured from the outer right support C. Support moments are positive when they are hogging in the sign I am about to check, or, safer: I state the sign by the known case.

**Numerical.** Two equal spans L, uniform load w on both, simple ends, so M_A = M_C = 0. Free bending-moment diagram is a parabola, peak w L² / 8, area a = (2/3) × L × w L² / 8 = w L³ / 12. Centroid of that symmetric area is at L/2 from either end.

6 a x / L = 6 × (w L³ / 12) × (L/2) / L = w L² / 4.

Equation: 2 M_B (L + L) + w L² / 4 + w L² / 4 = 0, if the free-moment terms enter with the sign that produces hogging.

4 M_B L = − w L² / 2 when the published sign puts the free-moment terms on the right-hand side as negative. Then M_B = − w L² / 8, the negative sign meaning hogging if sagging is positive.

**I will say the result, not only the algebra.** For two equal spans with the same uniform load and simple outer ends, the moment at the middle support is w L² / 8 hogging. The midspan moment is w L² / 8 sagging minus half of that hogging ordinate. Half of w L² / 8 is w L² / 16, so the net midspan moment is w L² / 16 sagging. Check: w L² / 8 − (1/2)(w L² / 8) = w L² / 16. Yes.

**Settlement term.** If support B settles by δ relative to the line of A and C, an extra term proportional to E I δ / L appears. I write it from the derivation rather than from a half-remembered sign. The panel is usually satisfied if I say the term exists, give its dimension, and get the no-settlement case right.

**Follow-up.** When will you not use the three-moment theorem? For a frame with sway, for a beam of varying section unless I integrate, and for a grid. It is a beam theorem.

## H8. Slope deflection and a sway portal.

**Speak this.** Slope deflection writes the end moments in terms of the end rotations and the chord rotation. It is the stiffness method before the matrices are assembled. For a prismatic member, clockwise positive, chord rotation ψ positive clockwise:

M_AB = FEM_AB + (2 E I / L) (2 θ_A + θ_B − 3 ψ)

M_BA = FEM_BA + (2 E I / L) (θ_A + 2 θ_B − 3 ψ)

ψ = Δ / L, where Δ is the transverse displacement of the far end relative to the near end.

**Numerical.** Single-bay portal ABCD. A and D fixed. Columns AB and DC, height 4 m. Beam BC, length 6 m. E I the same for all three members. Horizontal load 20 kN at beam level. No vertical load.

Unknowns: θ_B, θ_C, and the sway Δ. Symmetry of this loading: both joints rotate clockwise by the same angle θ. Both columns have the same clockwise chord rotation ψ = Δ / 4. The beam has no chord rotation.

Column, top moment:

M_BA = (2 E I / 4) (2 θ − 3 ψ) = (E I / 2) (2 θ − 3 ψ)

Beam:

M_BC = (2 E I / 6) (2 θ + θ) = E I θ

Joint B, M_BA + M_BC = 0:

(E I / 2) (2 θ − 3 ψ) + E I θ = 0

Divide by E I: θ − 1.5 ψ + θ = 0, so 2 θ = 1.5 ψ, and θ = 0.75 ψ.

Storey equilibrium. With these rotations, each column develops end moments whose sum, divided by the height, is a shear of 10 kN. Two columns give 20 kN. The arithmetic is:

M_AB = (E I / 2) (θ − 3 ψ) = (E I / 2) (−2.25 ψ) = −1.125 E I ψ

M_BA = (E I / 2) (1.5 ψ − 3 ψ) = −0.75 E I ψ

The shear relation that matches the 20 kN load gives E I ψ = 21.33 kN·m.

Then the column base moment is 24 kN·m, the column top moment is 16 kN·m, and the beam end moment is 16 kN·m. Joint check: 16 from the column and 16 from the beam balance. Shear check: (24 + 16) / 4 = 10 kN per column, 20 kN altogether.

**What to draw.** Columns have the larger moment at the fixed base. The beam is in double curvature from the sway. There is no vertical-load sagging in this particular case.

**Follow-up: moment distribution with sway.** I do not know the sway at the start, so I cannot write 6 E I Δ / L². I analyse the frame in two stages, or I carry one unknown sway. Stage one: joints free to rotate, sway prevented, a holding force appears at beam level. Stage two: a chosen sway is imposed with joint moments distributed, and the sway force is found. I scale the second stage so that the algebraic sum of the holding forces equals the real horizontal load. That scale factor is the real sway. For the portal above, the answer must come out to the same 24 kN·m and 16 kN·m.

## H9. Kani’s method, only as far as a teacher needs.

**Speak this.** Kani’s method is an iterative form of slope deflection used in many Indian classrooms. The rotation factor of a member at a joint is minus one-half of its distribution factor. The rotation contribution is applied to the near end, and half of it is carried to the far end with the same sign, which is already built into the rotation factor’s minus sign. For frames with sway there is also a displacement factor. I teach moment distribution first. I teach Kani if the university syllabus names it. The final end moments must satisfy the same joint equilibrium as moment distribution. If they do not, the iteration is unfinished or the sign of a rotation factor is wrong.

## H10. Influence lines.

**Speak this.** An influence line is a diagram of one effect — a reaction, a shear, a moment, or a member force — plotted against the position of a single unit load. It is not a bending-moment diagram. A bending-moment diagram is drawn for one fixed set of loads. An influence line is drawn for one effect, for all positions of a unit load.

**Simply supported span L, section at distance a from the left support and b from the right, a + b = L.**

- Reaction at the left support: a straight line, ordinate 1 under the left support and 0 under the right support.
- Bending moment at the section: a triangle, peak ordinate a b / L under the section.
- Shear at the section: ordinate −a/L just to the left of the section and +b/L just to the right. The jump is 1. The diagram is zero at both supports.

**Use.** A single moving load is placed at the maximum positive ordinate if I want the maximum positive effect. A uniform load longer than the span covers the whole span. A uniform load shorter than the span, or a train of wheel loads, is placed by trial so that the change in effect when the train moves a small distance is zero. For a distributed load that I may break, I load only the regions where the influence line has the sign I want. That last rule is the one students miss on a continuous beam.

**Muller-Breslau, one sentence.** The influence line of a reaction component is the deflected shape obtained by releasing that component and imposing a unit displacement in its direction. For a moment, insert a hinge and impose a unit relative rotation. For a shear, impose a unit relative transverse slip without a relative rotation. In a determinate beam the deflected shape is made of straight lines. In an indeterminate beam it is a curved elastic line, and the ordinates are real influence-line ordinates to scale.

**Follow-up.** Maximum bending moment at a midspan section of a two-span continuous beam under a uniform live load. Load the span that contains the section. Do not load the other span, because the influence line there has the opposite sign and would reduce the moment. Dead load remains on both spans. Live load is the load that moves.

## H11. Arches and cables, the determinate cases.

**Speak this.** A three-hinged arch is statically determinate. There are four reactions and four equations: three equilibrium equations and the condition that the bending moment at the central hinge is zero. For a symmetrical arch of span L and rise h, with a uniform load w over the whole span, the horizontal thrust is w L² / (8 h). The bending moment at a section is the simple-beam moment at that section minus H times the height of the arch axis at that section.

**Eddy’s theorem.** The bending moment at a section equals H times the vertical intercept between the linear arch and the actual arch axis. The linear arch for a given load system is the funicular shape, the shape of a cable that would carry those loads with no bending. If the arch axis is built to the funicular shape for one load case, the bending moment is zero for that load case only. It is not zero for a half-span load. A parabolic three-hinged arch under full-span uniform load has no bending. Under load on one half, it does.

**Two-hinged arch.** Indeterminate to the first degree. The redundant is usually H. Compatibility: the horizontal approach of the supports is zero, or equals the known support movement.

**Fixed arch.** Indeterminate to the third degree.

**Cable.** A cable has no bending stiffness in the model. Its shape is the funicular shape. Uniform load per horizontal distance gives a parabola, which is the right model for a suspension-bridge cable carrying a level deck. Uniform load per length of cable gives a catenary, which is the right model for a cable hanging under its own weight. The horizontal component of cable tension is constant if the loads are vertical. H = w L² / (8 d) for a parabolic cable of span L and sag d under uniform horizontal load w. The maximum tension is at the support: √(H² + V²), where V is half the total load for a symmetric cable.

**Follow-up.** Why is an arch economical for a long span? The horizontal thrust reduces the bending moment, so the section carries the load mainly by compression. The supports and the foundations must be able to take that thrust. If they cannot, the arch is the wrong structure, and a simply supported girder or a cable with an anchorage is the honest choice.

## H12. Approximate analysis of building frames.

**Speak this.** These methods are for preliminary sizes and for checking whether a computer result is sensible. They are not the final analysis of an irregular building.

**Substitute frame, for gravity load.** Take the beam at the floor of interest, with the columns above and below, and treat the far ends of those columns as fixed. The rest of the building is left out. This is reasonable for a regular frame under vertical load because the beams above and below restrain the columns. It is not a lateral-load method.

**Portal method, for lateral load on a low regular frame.** Assume points of inflection at mid-height of each column and at midspan of each beam. Assume that an interior column takes twice the shear of an exterior column, because the interior column has about twice the stiffness from the beams framing into it. Then statics gives every moment.

**Cantilever method, for a tall regular frame.** Assume inflection points at mid-height and midspan, and assume that the axial stress in a column is proportional to its distance from the centroid of the column group. The building is treated as a cantilever. This is closer to the behaviour of a slender tower than the portal method is.

**What I will say if the panel asks which one the department should teach.** Teach the assumptions and one numerical of the portal method. Then show the same frame in a stiffness solution and compare. The student should see the error, not only the shortcut.

## H13. Flexibility method and stiffness method.

**Speak this.** Both methods enforce equilibrium and compatibility. They choose different unknowns.

**Flexibility, or force method.** Choose the redundant forces, remove them, and write the displacements corresponding to those redundants. Those displacements must be zero, or equal to a known settlement.

The equation is f R + Δ_0 = 0.

f_ij is the displacement at release i due to a unit force at release j, on the determinate primary structure. Δ_0 is the displacement at that release caused by the real loads, temperature, or lack of fit, with the redundants removed. Maxwell’s reciprocal theorem says f_ij = f_ji for a linear structure, so the flexibility matrix is symmetric.

**Stiffness, or displacement method.** Choose the joint displacements. Restrain every joint, find the fixed-end forces, then find the forces needed to impose each unit joint displacement. Equilibrium of each joint gives

K d = F

K is the stiffness matrix, d the unknown displacements, F the joint loads including the release of the fixed-end forces. Slope deflection is this method written one member at a time. Moment distribution is this method solved by iteration instead of by inverting K.

**Why software uses stiffness.** The unknowns are always the joint displacements, whether the frame is determinate or not. The member stiffness matrix is standard. A release is a small change in assembly, not a new primary structure. The force method is often faster by hand when there is only one redundant, as in a propped cantilever or a two-hinged arch. I would not assemble a 12-by-12 flexibility matrix on a board.

**A teacher’s check of a computer model.** Reactions must balance the applied loads, vertically, horizontally, and in moment. A symmetric load on a symmetric frame must produce a symmetric result. A side sway under pure vertical load on a symmetric portal must be zero. If the program shows a sway, the drawing or the support fixity is wrong. I also check one member by hand: a fixed beam under uniform load must give w L² / 12.

## H14. Plastic analysis.

**Speak this.** Elastic analysis stops, in teaching, at first yield. Plastic analysis uses the extra capacity that appears when a section yields and rotates at a nearly constant plastic moment, provided the section is ductile and is restrained against local and lateral buckling. The plastic moment is M_p = f_y Z_p. The elastic section modulus gives the yield moment M_y = f_y Z_e. The shape factor is M_p / M_y = Z_p / Z_e.

**Shape factors to remember.**

| Section | Shape factor |
| --- | --- |
| Rectangle | 1.50 |
| Circle | about 1.70 |
| Typical rolled I-section, bending about the major axis | about 1.12 to 1.15 |
| Diamond, bending about a diagonal | 2.0 |

**Rectangle, shown rather than memorised.** The plastic neutral axis splits the area in half. Each half has its centroid at d/4 from the plastic neutral axis, so the lever arm between the two resultants is d/2. Each force is f_y b d / 2. So M_p = f_y b d² / 4 and Z_p = b d² / 4. Z_e = b d² / 6. Shape factor = 1.5.

**Collapse of a simply supported beam, central point load.** One hinge at midspan. M_p = P L / 4, so P = 4 M_p / L.

**Collapse of a fixed beam, central point load.** Hinges at both ends and at midspan. Virtual work: each half rotates by θ, the centre deflects by θ L / 2, the two end hinges rotate by θ, and the central hinge rotates by 2θ. External work P θ L / 2. Internal work M_p θ + M_p θ + 2 M_p θ = 4 M_p θ. Therefore P = 8 M_p / L.

**Collapse of a fixed beam, uniform load.** The same three hinges. External work is w θ L² / 4. Internal work is again 4 M_p θ. Therefore w = 16 M_p / L².

**Redistribution is more than the shape factor.** For the fixed beam with a central point load, first yield is at the ends when P L / 8 = M_y, so P_y = 8 M_y / L. Collapse is P_c = 8 M_p / L. The ratio P_c / P_y equals the shape factor. For uniform load, first yield is w_y = 12 M_y / L², because the elastic end moment is w L² / 12. Collapse is 16 M_p / L². The ratio is (16/12) times the shape factor, which is 2.0 for a rectangle. The extra comes from redistribution of the moment diagram, not only from the shape of the cross-section. That is the remark that shows the subject has been understood.

**Fixed portal, feet fixed, horizontal load at beam level, plastic moment M_p the same for beam and columns, no vertical load.** Sway mechanism: hinges at both feet and both knees. Each rotates by θ = Δ / h. Internal work 4 M_p θ. External work H h θ. So H = 4 M_p / h.

**Portal with pinned feet.** The feet are already hinges. Plastic hinges form at the two knees. Internal work 2 M_p θ. H = 2 M_p / h.

**Upper-bound warning.** Any assumed mechanism gives a collapse load greater than or equal to the true collapse load. The true mechanism is the one that gives the lowest load, and a static check must show that the moment nowhere exceeds M_p. If I assume a beam hinge for a portal that carries only a horizontal load, I will compute H = 6 M_p / h for a fixed portal. That number is an upper bound. It does not govern, because the sway mechanism collapses at 4 M_p / h. I say this so that the panel hears the kinematic theorem and not only a formula.

**What IS 800 allows.** Clause 4.5 of IS 800:2007 permits plastic analysis and design when the members that form hinges have the required rotation capacity, are restrained against lateral-torsional buckling, and satisfy the limits printed in that clause, including a limit on the yield stress and on the shear present at the hinge. Plastic analysis is not a licence to use M_p for a slender section or for an unrestrained beam. The ordinary beam design in Section 8 is still the limit-state check of bending, shear, and deflection.

## H15. Frequently confused pairs in structural analysis

| Pair | Distinction to say aloud |
| --- | --- |
| Bending-moment diagram and influence line | One is for a fixed load system. The other is for a unit load in every position. |
| Static indeterminacy and kinematic indeterminacy | One counts unknown forces. The other counts unknown displacements. A fixed portal can be statically indeterminate to the third degree and kinematically indeterminate to the third degree if axial deformation is neglected. The numbers are not definitions of each other. |
| Stiffness 4EI/L and 3EI/L | 4EI/L when the far end is fixed. 3EI/L when the far end is pinned. |
| Carry-over 1/2 and 0 | One-half to a fixed far end. Zero to a pinned far end. |
| Elastic fixed-end moment wL²/12 and collapse load | wL²/12 is an elastic end moment. 16 M_p/L² is a plastic collapse load for a fixed beam. They are not two versions of the same answer. |
| Three-hinged arch and two-hinged arch | Three hinges: determinate. Two hinges: one redundant, usually the thrust. |
| Portal method and cantilever method | Both are approximate lateral-load methods. Portal splits the shear in a fixed ratio. Cantilever splits the axial force as a bending stress. Neither is a gravity-load method. |
| Force method and displacement method | Redundant forces, or joint displacements. Software uses displacements. |

## H16. Laboratory and demonstration work

A structural-analysis laboratory usually contains a continuous beam, a three-hinged arch, a portal frame, an influence-line apparatus, and a deflection bench. The teaching point is the comparison with theory, not the instrument.

**Continuous beam.** Measure support reactions with proving rings or load cells. Compare with the reaction from the three-moment result. For two equal spans with uniform load on both, total load 2 w L, each end reaction is 0.375 w L and the middle reaction is 1.25 w L. Check: 0.375 + 1.25 + 0.375 = 2. The middle reaction is 3.33 times one end reaction, not 1.25 times it. If the measured reactions do not match, look for friction at the supports and for a load that is not uniform.

**Three-hinged arch.** Measure H and compare with w L² / (8 h) for full uniform load. Then load one half only and show that the crown hinge still has zero moment while the quarter-span sections do not.

**Portal.** Apply a small horizontal load within the elastic range. The base moment should exceed the knee moment for fixed feet. If the measured base moment is nearly zero, the base is not fixed.

**Precaution I will say.** Stay inside the elastic range unless the apparatus is a plastic-collapse model. A steel strip that has been yielded is no longer the elastic beam in the instruction sheet.

---

# I. Reinforced Concrete Design — IS 456:2000

High-priority ideas: limit state rather than working stress, partial safety factors, the assumptions of the flexure theory, under-reinforced behaviour, shear steel, development length, cover and durability, one-way and two-way slabs, short columns, and the footing shear checks. Design numbers below are the established provisions. Confirm them in the amended code you will carry into the interview.

## I1. Why limit-state design, and what are the two limit states?

**Speak this.** A structure must be safe against collapse and must remain fit for use. IS 456 therefore checks the limit state of collapse and the limit state of serviceability. Collapse covers flexure, shear, torsion, and compression. Serviceability covers deflection and cracking. The old working-stress method used one global factor of safety and a linear elastic section. It is still described in Annex B. It is not the method I use for a new design.

**Loads.** For the ordinary gravity combination, clause 36.4 uses 1.5 times dead load and 1.5 times live load. When wind or earthquake is included, the factors change: a combination of the order of 1.2 on dead, live, and wind is used, and there is a combination with dead load reduced to 0.9 when the dead load relieves the overturning. I will speak the combination that matches the question rather than recite every row. The principle is that the factors are on the loads, and they are different from the factors on the materials.

**Materials.** Concrete is divided by 1.5. Steel is divided by 1.15. The design compressive strength used in the stress block is 0.446 f_ck, which is 0.67 f_ck / 1.5. The design yield stress of steel is 0.87 f_y.

**Follow-up.** Why is the steel factor smaller than the concrete factor? Steel is manufactured to a tighter tolerance. Concrete strength varies with batching, compaction, and curing. The code spends more of the safety margin on the material that varies more.

## I2. Assumptions of the limit-state flexure theory.

**Speak this.** Plane sections remain plane, so strain is linear. The maximum compressive strain in concrete is 0.0035. The tensile strength of concrete is ignored. The concrete stress block is the design parabola-rectangle, with a peak design stress of 0.446 f_ck. The steel stress-strain curve is the design curve in the code, with a maximum design stress of 0.87 f_y. The section is under-reinforced, or at the limit, so that the steel yields before the concrete reaches 0.0035 in a brittle way.

**Consequences I use every time.** Total concrete compression on a rectangular section is 0.36 f_ck b x_u. Its centroid is at 0.42 x_u from the extreme compression fibre. Tension is 0.87 f_y A_st when the steel has yielded. Equilibrium gives

x_u = 0.87 f_y A_st / (0.36 f_ck b)

M_u = 0.87 f_y A_st (d − 0.42 x_u)

which is the same as 0.36 f_ck b x_u (d − 0.42 x_u).

## I3. Limiting neutral-axis depth, and why over-reinforced design is refused.

**Speak this.** The limiting neutral-axis depth is the depth at which the steel just reaches its design yield strain as the concrete reaches 0.0035. From similar triangles,

x_u,max / d = 0.0035 / (0.0035 + 0.002 + 0.87 f_y / E_s)

with E_s = 2×10⁵ N/mm².

| Steel | x_u,max / d | M_u,lim / (f_ck b d²), for a rectangle |
| --- | --- | --- |
| Fe 250 | 0.53 | 0.149 |
| Fe 415 | 0.48 | 0.138 |
| Fe 500 | 0.46 | 0.133 |

Fe 550 and Fe 600 are not an excuse to guess. The same formula gives about 0.44 for Fe 550 and about 0.43 for Fe 600. I say “about” and I compute them if the design uses those grades. The printed interview tables that stop at Fe 500 are the original code values.

If x_u is less than x_u,max, the section is under-reinforced. The steel yields, the curvature increases, and the failure is ductile. If x_u equals x_u,max, the section is balanced in the limit-state sense. If the formula gives x_u greater than x_u,max, the concrete would crush before the steel yields. I do not accept that section. I increase the depth, or I add compression steel and redesign. I do not “just put in the limiting moment and extra unused tension steel” without checking the compression steel.

**Follow-up.** Why does a higher-grade steel have a smaller x_u,max / d? Because it must strain further before it yields. For the concrete strain to stay 0.0035, the neutral axis must be higher. A beam with Fe 500 is shallower in its permitted compression zone than a beam with Fe 415, so its limiting moment coefficient is smaller even though the steel is stronger. The steel strength is used through A_st, not through a larger x_u,max.

## I4. Numerical — singly reinforced beam, flexure and shear.

**Given.** Simply supported rectangular beam. Effective span 5 m. Factored uniform load 25 kN/m, including the factored self-weight. Breadth 230 mm. Effective depth 450 mm. Concrete M20. Steel Fe 415. Effective cover is already included in the 450 mm.

**Moment and shear.**

M_u = w L² / 8 = 25 × 25 / 8 = 78.1 kN·m

V_u = w L / 2 = 62.5 kN

**Limiting moment.**

M_u,lim = 0.138 × 20 × 230 × 450² = 128.5 kN·m

78.1 is less than 128.5, so a singly reinforced section is enough.

**Steel.** Solve x_u = 0.87 × 415 × A_st / (0.36 × 20 × 230) together with M_u = 0.87 × 415 × A_st × (450 − 0.42 x_u). The result is A_st = 540 mm², and x_u = 118 mm. x_u,max = 0.48 × 450 = 216 mm. The section is under-reinforced.

Provide 3 bars of 16 mm diameter. Area = 3 × 201 = 603 mm².

p_t = 603 / (230 × 450) × 100 = 0.58 percent.

Minimum tension steel is 0.85 b d / f_y = 0.85 × 230 × 450 / 415 = 212 mm², about 0.205 percent. Provided steel is above the minimum. Maximum steel is 4 percent of the gross cross-section, which is far above 603 mm².

**Shear.**

τ_v = V_u / (b d) = 62,500 / (230 × 450) = 0.60 N/mm².

From Table 19 of IS 456, for M20 and p_t near 0.50 to 0.75, τ_c is about 0.46 to 0.56 N/mm². At 0.58 percent, τ_c is about 0.49 N/mm². I say “about” because I am interpolating Table 19, and in the design office I read the row.

τ_c,max for M20 is 2.8 N/mm². The section is large enough.

V_uc = 0.49 × 230 × 450 = 50.7 kN. V_us = 62.5 − 50.7 = 11.8 kN.

Eight-millimetre two-legged stirrups: A_sv = 2 × 50.3 = 100.6 mm². Clause 40.4 does not let me use a stirrup design stress above 415 N/mm² even if the longitudinal bars are Fe 500. Here the bars are Fe 415 anyway.

s_v = 0.87 × 415 × 100.6 × 450 / 11,800 = 1,385 mm.

The calculated spacing is not the spacing I provide. The maximum spacing is the smaller of 0.75 d and 300 mm, so 300 mm. Minimum shear reinforcement, A_sv / s_v ≥ 0.4 b / (0.87 f_y), also permits a spacing wider than 300 mm in this beam. Provide 8 mm two-legged stirrups at 300 mm centres. The first stirrup is placed close to the face of the support.

**Development.** For a plain bar in M20, the design bond stress is 1.2 N/mm². For a deformed bar it is increased by 60 percent, so τ_bd = 1.92 N/mm².

L_d = φ σ_s / (4 τ_bd) = 16 × 0.87 × 415 / (4 × 1.92) = 752 mm.

The bar must extend this distance beyond the section where it is fully stressed, or be given an equivalent anchorage. At a simple support I check clause 26.2.3.3: the anchorage beyond the centre of the support, including the hook if any, must satisfy the rule that uses 1.3 M_1 / V + L_0. I do not claim that 752 mm is available inside a 230 mm wall. If it is not, I bend the bar, or I reduce the bar diameter, because L_d is proportional to the diameter.

**Serviceability, in one check.** Basic span-to-effective-depth ratio for a simply supported beam is 20. Span / d = 5000 / 450 = 11.1, which is below 20. The modification factor for tension steel will not pull a ratio of 11 below the limit. Deflection is satisfied by clause 23.2.1. I still say that this is a deemed-to-satisfy rule, and that Annex C is available if the limit is exceeded or the loading is unusual.

## I5. Shear, diagonal tension, and the stirrup formula.

**Speak this.** Shear stress τ_v = V_u / (b d) for a rectangular beam. The concrete contribution τ_c comes from Table 19 and increases with the percentage of tension steel and with the grade of concrete. If τ_v exceeds τ_c, stirrups take the excess. If τ_v exceeds τ_c,max from Table 20, the section is too small. I enlarge the section. I do not add stirrups to cure a τ_c,max failure.

V_us = 0.87 f_y A_sv d / s_v

so

s_v = 0.87 f_y A_sv d / V_us

The vertical-stirrup derivation is equilibrium of the diagonal tension over a horizontal length s_v, with the lever arm taken as d in the code’s design formula. Bent-up bars are allowed by the code and are a poor first choice in a modern beam. Stirrups confine the concrete as well as carry shear. Bent-up bars do not confine it.

**Minimum stirrups.** Even when τ_v is less than τ_c, a beam receives minimum shear reinforcement. A slab generally does not, because a slab has a different redistribution and the code’s slab rules govern. This difference is a frequent follow-up.

**Follow-up.** Why cap the stirrup stress at 415 N/mm²? Higher-grade steel needs a larger strain to develop a higher stress. That wider crack damages the aggregate interlock that is part of the concrete’s shear resistance. The code keeps the design stress of the shear reinforcement from running ahead of the crack width.

## I6. Bond, anchorage, laps, and curtailment.

**Speak this.** Bond is what transfers force from the steel to the concrete. Development length is the embedded length required to develop the design stress in the bar.

L_d = φ σ_s / (4 τ_bd)

Design bond stresses for plain bars in tension, clause 26.2.1.1: M20 is 1.2, M25 is 1.4, M30 is 1.5, M35 is 1.7, and M40 and above is 1.9 N/mm². Deformed bars in tension: increase by 60 percent. Bars in compression: increase the tension value by a further 25 percent. So a deformed bar in compression in M20 uses 1.2 × 1.6 × 1.25 = 2.4 N/mm².

A lap in tension is at least the development length, and the code adds conditions where more than one bar is lapped at a section. Laps of large bars are not used. The clause to read is 26.2.5: bars above the diameter given there, which the code text sets at 36 mm in the provision teachers quote, are welded or mechanically spliced rather than lapped. I will read that sentence in the amended copy before I argue 32 versus 36.

Curtailment is not done at the theoretical cut-off. The bar is extended by a distance required by the code beyond the point where it is no longer needed, and the remaining bars must still be able to develop their force. Cutting all the tension bars at midspan of a continuous beam is a classic site error, because the hogging bars are required over the support, and the sagging bars are required in the middle.

## I7. Cover, durability, and cracking.

**Speak this.** Nominal cover protects the steel against corrosion and fire, and it provides the concrete around the bar that bond assumes. It is measured to the outermost steel, including the stirrup, not to the main bar only. A drawing that calls for 25 mm cover to the main bar and then adds a 8 mm stirrup has only 17 mm to the stirrup. The site will cast what the drawing dimensions imply. I dimension the cover to the stirrup.

**Exposure and the durability table, Table 5, the values used in design.**

| Exposure | Minimum grade | Maximum free water-cement ratio | Minimum cement content, kg/m³ |
| --- | --- | --- | --- |
| Mild | M20 | 0.55 | 300 |
| Moderate | M25 | 0.50 | 300 |
| Severe | M30 | 0.45 | 320 |
| Very severe | M35 | 0.45 | 340 |
| Extreme | M40 | 0.40 | 360 |

**Nominal cover, Table 16.** Mild 20 mm, moderate 30 mm, severe 45 mm, very severe 50 mm, extreme 75 mm, and never less than the diameter of the bar. Footings are given at least 50 mm. Fire resistance can demand a larger cover. The largest requirement governs.

**The interview point.** A mix that reaches M20 on a cube is not automatically durable in a severe exposure. Durability fixes the grade, the water-cement ratio, the cement content, and the cover together. Strength is only one of the four.

**Crack width.** The general limit in the code’s serviceability provisions is 0.3 mm. A more severe environment, and liquid-retaining structures designed to IS 3370, use tighter limits. Crack width is controlled by bar diameter, bar spacing, cover, and the stress in the steel at service load. Providing fewer large bars increases the crack spacing and the crack width. Providing more, smaller bars at the same area improves cracking. That is why a water tank is not detailed like a building beam.

## I8. Deflection control.

**Speak this.** Clause 23.2.1 gives basic span-to-effective-depth ratios for spans up to 10 m: cantilever 7, simply supported 20, continuous 26. Above 10 m, the simply supported and continuous values are multiplied by 10/span in metres. The basic ratio is then multiplied by the modification factor for tension steel, from the figure that depends on p_t and on the service stress in the steel, and by the factor for compression steel if compression steel is provided. A flanged beam has a further factor.

If the final ratio is at least the actual span/d, the beam is deemed to satisfy deflection. If not, I deepen the beam or compute the deflection. I do not add a few bars and claim the deflection has improved, unless the modification factor actually rises enough. Extra tension steel can reduce the modification factor, because a more heavily reinforced beam has a smaller factor in that figure. The usual cure for deflection is depth.

**Follow-up.** A cantilever of 2 m clear span. Basic ratio 7, so d should be at least about 2000/7 = 286 mm before modification factors. A 150 mm slab used as a long cantilever is the element that sags on site. The code had already warned.

## I9. One-way slab, two-way slab, and the corners.

**Speak this.** A slab panel that bends mainly in one direction is a one-way slab. The practical test in the code’s two-way procedure: if the longer span divided by the shorter span is greater than 2, the slab is designed as one-way. If the ratio is 2 or less, both directions are designed, using the moment coefficients of Annex D.

**One-way slab.** Design a 1 m strip as a beam. Main steel is in the short direction for a slab spanning between long supports. Distribution steel is across the main steel, not less than 0.12 percent of the gross area for high-yield bars and 0.15 percent for mild steel, and spaced at not more than 5 d or 450 mm. Main-steel spacing is not more than 3 d or 300 mm.

**Minimum slab steel.** 0.12 percent of the total cross-section for high-yield deformed bars, and 0.15 percent for mild steel, in each direction for a two-way slab’s rules as the code states them. This percentage uses the gross thickness, not the effective depth. A 120 mm slab with Fe 500 needs 0.0012 × 1000 × 120 = 144 mm² per metre. Eight-millimetre bars at 300 mm give 168 mm² per metre. Eight-millimetre bars at 400 mm give 126 mm² and fail the minimum.

**Two-way slab.** Moments are α w l_x², where l_x is the short span and α comes from the annex tables for the edge conditions. A simply supported panel and a restrained panel use different tables. Restrained panels have negative moments at continuous edges and positive moments at midspan.

**Corners.** Where a two-way slab is simply supported on a wall that does not restrain uplift, the corners can lift. Torsion reinforcement is provided at a discontinuous corner: mesh, in plan, over a distance of one-fifth of the short span, with an area in each of the four layers equal to three-quarters of the maximum midspan steel in the short direction, when both edges meeting at the corner are discontinuous. Where one edge is continuous, the fraction is one-half. Where both edges are continuous, torsion steel of this kind is not required. Holding the corner down is part of the design assumption. A slab that was designed as restrained and then built on a half-brick wall without the top steel will crack at the top near the supports.

**Follow-up.** A one-way slab still needs distribution steel. Temperature, shrinkage, and transverse bending from a concentrated load are the reasons. It is not “optional steel because the bending moment is zero.”

## I10. Flanged beams.

**Speak this.** In a monolithic slab-and-beam floor, part of the slab acts as the compression flange of the beam. The effective flange width is limited by shear lag.

For a T-beam, the effective width is the least of the actual available width and

l_0 / 6 + b_w + 6 D_f

For an L-beam,

l_0 / 12 + b_w + 3 D_f

l_0 is the distance between points of zero moment, taken as 0.7 times the effective span for a continuous beam unless a better value is known. D_f is the flange thickness. b_w is the web width.

If the neutral axis falls inside the flange, the section is designed as a rectangle of width equal to the effective flange width. If the neutral axis falls in the web, the compression in the flange and the compression in the web are written separately. The steel is often larger than a rectangular-beam estimate that used only b_w, because the flange compression allows a larger lever arm and a larger moment. Using the web width alone for a sagging moment is safe but wasteful. Using the full room width as the flange, without the l_0 limit, is unsafe.

## I11. Columns.

**Speak this.** A compression member is short if both slenderness ratios are not greater than 12. The ratios are the effective length about each axis divided by the corresponding lateral dimension. If either ratio exceeds 12, the column is slender and an additional moment is required.

Effective length comes from Annex E, not from the bare unsupported length. A column held in position and restrained in direction at both ends has an effective length smaller than the unsupported length. A column in a sway frame can have an effective length larger than the unsupported length. Using L_unsupported / 2 for every building column is wrong.

**Minimum eccentricity.** The load is never assumed perfectly axial.

e_min = L / 500 + D / 30, and not less than 20 mm.

L is the unsupported length and D is the lateral dimension in the direction considered.

**Axial strength of a short column under that minimum eccentricity only.**

P_u = 0.4 f_ck A_c + 0.67 f_y A_sc

A_c is the concrete area excluding the steel. This formula is not for a column with a real frame moment. If the eccentricity exceeds the minimum, I use the interaction chart.

**The pure axial capacity used on the chart axis.**

P_uz = 0.45 f_ck A_c + 0.75 f_y A_sc

**Longitudinal steel.** Not less than 0.8 percent of the gross area. Not more than 4 percent, so that the concrete can be placed. The code allows up to 6 percent where the bars are lapped and the extra steel is unavoidable. Minimum bar diameter is 12 mm. Minimum number of bars is 4 in a rectangle and 6 in a circle.

**Ties.** Diameter not less than one-quarter of the largest longitudinal bar, and not less than 6 mm. Spacing not more than the least lateral dimension, not more than 16 times the smallest longitudinal bar, and not more than 300 mm. The 300 mm limit often governs in a large column. Ties are closed. In a seismic region the tie rules of IS 13920 replace these ordinary limits in the plastic-hinge zones.

**Numerical.** A 400 mm square short column, M25, Fe 500, 8 bars of 20 mm. A_sc = 8 × 314 = 2,512 mm². Gross area = 160,000 mm². Steel percentage = 1.57, which is between 0.8 and 4. Concrete area = 157,488 mm².

P_u = 0.4 × 25 × 157,488 + 0.67 × 500 × 2,512 = 2,416 kN.

I state the condition: short column, factored axial load, eccentricity not greater than the minimum. A moment from a beam removes this formula from the table and sends me to the chart.

**Slender-column additional moment.** The code form is an additional eccentricity

e_a = (L_e)² / (2000 D)

and the additional moment is P_u times that eccentricity, not less than the minimum-eccentricity moment. The two axes are checked. Biaxial bending uses the interaction equation in the code, of the form (M_x / M_ux)^α + (M_y / M_uy)^α ≤ 1, with α depending on the axial-load ratio. I quote α from the clause when I am at the board. I do not invent the exponent.

## I12. Footings.

**Speak this.** The footing spreads the column load so that the soil pressure stays within the allowable bearing pressure, and the footing itself survives flexure, one-way shear, and punching shear.

**Net pressure.** If the allowable bearing pressure is a net pressure, the self-weight of the footing and the soil on top of it is not added again when I compute the upward pressure that bends the footing. That weight acts downward and is balanced by an equal soil pressure, so it does not cause bending. Students who add the footing weight to the column load and also use a net soil pressure double-count it. Students who use a gross soil pressure must include the weight. I say which pressure I was given.

**Flexure.** The critical section for a concrete column is at the face of the column. The footing is designed as a cantilever of that projection, for the upward net pressure.

**One-way shear.** Critical section at a distance d from the face of the column. τ_v is compared with τ_c from Table 19, as for a beam, with the percentage of steel provided.

**Two-way, or punching, shear.** Critical section at a distance d/2 from the face of the column, so the perimeter is outside the column. For a square column of side a,

b_0 = 4 (a + d)

τ_v = V_u / (b_0 d)

V_u is the upward force on the area outside this perimeter, not the whole column load. The permissible stress is k_s × 0.25 √f_ck. k_s is 0.5 + β_c, not greater than 1, where β_c is the short side of the column divided by the long side. For a square column, β_c = 1 and k_s = 1. Punching, not flexure, usually decides the thickness of a footing.

**Follow-up.** A footing can be thick enough for punching and still fail in bending if the steel is short. The bars must extend beyond the critical section by the development length, and they are turned up at the ends where the available length is short.

## I13. Working-stress method, if the panel insists.

**Speak this.** Annex B gives modular-ratio design. The modular ratio is m = 280 / (3 σ_cbc). For M20, σ_cbc is 7 N/mm², so m = 13.3. The transformed steel area is m times A_st, or 1.5 m times A_st in compression because of creep. The neutral axis is found from the transformed section, and the moment of resistance uses the triangular concrete stress and the steel stress, both kept below the allowable values. I can do it. I do not use it for a new building when the limit-state method is available, because it does not check the factored collapse state and the service state separately.

## I14. A short seismic pointer, without pretending this is the earthquake lecture.

**Speak this.** In seismic zones where ductile detailing is required, IS 13920 governs the detailing of frames that are part of the lateral-load system. The ordinary IS 456 tie is not enough in a plastic hinge. The stirrup and the tie are closed with a 135-degree hook, not a 90-degree hook, because a 90-degree hook opens when the concrete cover spalls and the bar is cycled. The spacing of confining steel near the beam and column ends is much tighter than 300 mm. Beam bars are not spliced in the plastic hinge. Column bars are spliced in the middle half of the storey, where the moment is smaller, unless the code’s special conditions are met. I will give the hook extension and the exact spacing from the amended IS 13920 when that subject is taken up. I will not invent them beside an IS 456 flexure calculation.

## I15. Frequently confused pairs in RCC

| Pair | Distinction to say aloud |
| --- | --- |
| Nominal cover and effective cover | Nominal cover is to the outer steel. Effective cover is to the centre of the tension steel. Effective depth is overall depth minus effective cover. |
| Balanced in working stress and balanced in limit state | In limit state, “balanced” means x_u = x_u,max. The steel has just yielded as the concrete reaches 0.0035. It is not the old modular-ratio critical neutral axis. |
| Under-reinforced and unsafe | Under-reinforced is the ductile mode the code wants. It is unsafe only if the area of steel is less than the area required for the moment, or less than the minimum. |
| τ_c and τ_c,max | τ_c is the concrete’s design shear strength before stirrups are added. τ_c,max is the absolute ceiling. Stirrups cover the gap between them. They do not raise the ceiling. |
| One-way shear and punching shear | One-way shear is a vertical plane at d from the face. Punching is a perimeter at d/2 from the face. |
| Short column by length and short column by code | A column 4 m long can be short if the effective-length ratios are within 12. A short pier can be slender if it is free to sway. |
| Net and gross soil pressure | Net pressure already excludes the overburden that balances the footing weight. Do not add that weight again into the bending pressure. |
| Development length and lap length | A lap must be at least as long as the development length, and sometimes longer. They are not separate unrelated numbers. |

## I16. Laboratory connection

The concrete laboratory belongs to the next part of this bank in full. For a design interview the link is this. The grade M20 in the calculation is the characteristic strength, the value below which not more than 5 percent of the test results are expected to fall. It is not the average of three cubes. A site cube that breaks at 20 N/mm² for an M20 mix is not a comfortable result. The target mean strength used in mix design is higher than f_ck by 1.65 times the standard deviation. I design the member for f_ck. I proportion the mix for the target mean strength. Those are two different numbers, and both are correct in their place.

---

# J. Steel Design — IS 800:2007

High-priority ideas: limit state, partial safety factors and the buckling trap, section classification, tension failure modes, compression buckling curves, laterally supported and unsupported beams, bolt shear and bearing, and the fillet weld. IS 800:1984 is the withdrawn working-stress code. If a panel asks for an allowable stress of 0.6 f_y, I say that this belongs to the 1984 code and I design to the 2007 limit-state code unless the question is historical.

## J1. What changed from the working-stress steel code to IS 800:2007?

**Speak this.** The 2007 code designs at the limit state of strength and the limit state of serviceability. Loads are multiplied by the partial factors in Table 4. Resistances are divided by the partial factors in Table 5. Deflection is checked under service loads. A single allowable stress is no longer the design method.

**Material factors, Table 5. This is a favourite trap.**

| Resistance | Symbol | Factor |
| --- | --- | --- |
| Yielding | γ_m0 | 1.10 |
| Buckling of a member | γ_m0 | 1.10 |
| Ultimate stress, fracture | γ_m1 | 1.25 |
| Bearing-type bolts | γ_mb | 1.25 |
| Friction-grip bolts | γ_mf | 1.25 |
| Shop welds | γ_mw | 1.25 |
| Site welds | γ_mw | 1.50 |

The trap is to put γ_m1 = 1.25 into the buckling formula. The code uses γ_m0 = 1.10 for member buckling. γ_m1 is for fracture on a net section and for the ultimate-stress part of block shear. Site welds carry a higher factor than shop welds because the workmanship is harder to control.

**Load factors, Table 4, the rows most often needed.** Dead plus imposed load: 1.5 on each. Dead plus imposed plus wind or earthquake: 1.2 on each. Dead plus wind or earthquake, with dead load causing the effect: 1.5. Where dead load resists overturning, the dead-load factor is 0.9. Serviceability combinations use 1.0. An amendment clarified that, in Table 6, live load includes superimposed dead load that is placed after construction. I mention that rather than pretend the original sentence was complete.

## J2. Section classification.

**Speak this.** A steel section fails locally by plate buckling if its walls are too thin, before the member reaches the stress the overall formula assumes. IS 800 divides sections into plastic, compact, semi-compact, and slender, using width-to-thickness ratios and

ε = √(250 / f_y)

For f_y = 250 N/mm², ε = 1. For f_y = 350, ε is less than 1, so the same plate is closer to slender. Higher-grade steel is not a free upgrade of a thin section.

**Outstand of a rolled beam flange, the ratios I use.**

| Class | b / t_f limit |
| --- | --- |
| Plastic | 9.4 ε |
| Compact | 10.5 ε |
| Semi-compact | 15.7 ε |

A welded outstand is held to tighter ratios than a rolled outstand: 8.4 ε, 9.4 ε and 13.6 ε for the same three classes. The web of an I-section with the neutral axis at mid-depth: 84 ε plastic, 105 ε compact, 126 ε semi-compact. If axial force moves the neutral axis, the web limit changes and I read Table 2 rather than force the mid-depth number.

**What the class allows.** A plastic section can form a plastic hinge with rotation capacity. A compact section can reach its plastic moment but is not credited with the same redistribution. A semi-compact section is designed for the yield moment, M_d = Z_e f_y / γ_m0. A slender section buckles locally first, and its effective width is reduced. I do not use Z_p for a slender section.

## J3. Tension members.

**Speak this.** The design strength is the smallest of three values: yielding of the gross section, rupture of the net section, and block shear.

**Yielding.**

T_dg = A_g f_y / γ_m0

**Rupture of a plate.**

T_dn = 0.9 A_n f_u / γ_m1

A_n is the net area, with holes deducted, and with a staggered chain taken along the path that gives the least area. The 0.9 accounts for the chance that the holes are not perfectly distributed.

**Rupture of an angle connected by one leg.** The outstanding leg is not fully effective. The code uses

T_dn = 0.9 A_nc f_u / γ_m1 + β A_go f_y / γ_m0

β depends on the shear-lag terms in clause 6.3.3 and is not taken greater than f_u γ_m0 / (f_y γ_m1), and not less than 0.7. I write β from the clause when the numbers are in front of me. I do not use the 1984 “net effective area” factors of 0.6 and 0.8 as if they were still the code.

**Block shear.** A block of the connected plate tears out. One plane is in shear and one plane is in tension. The code gives two combinations, one with the shear plane yielding and the tension plane fracturing, and the other with the shear plane fracturing and the tension plane yielding. The design block-shear strength is the larger of those two combinations? No: each combination is a possible mode, and the strength of the block is the lesser of the two calculated resistances? The correct statement is the one in clause 6.4: T_db is the smaller of the two expressions printed there. I will read the two expressions from the clause at the board if the panel asks for the formula, because swapping “smaller” and the yield-versus-ultimate pairing is a common slip. The idea I will not slip on is this: a connection can fail by tearing out a block even when the net section across the member is adequate.

**Numerical.** A flat 100 mm × 8 mm, f_y = 250, f_u = 410, one 18 mm hole for a 16 mm bolt.

A_g = 800 mm². T_dg = 800 × 250 / 1.10 = 181.8 kN.

A_n = (100 − 18) × 8 = 656 mm². T_dn = 0.9 × 656 × 410 / 1.25 = 193.8 kN.

Yielding governs. Design tensile strength = 182 kN, before block shear is checked. If the end distance and the pitch are small, block shear can undercut this number. I do not report 182 kN as the connection strength.

**Slenderness.** A tension member is also given a maximum slenderness so that it does not flap and so that reversal is not ignored. The usual limits from Table 3 are 180 where reversal from loads other than wind or earthquake can put it into compression, 350 for a tie that may reverse under wind in a roof truss, and 400 for a member that is always in tension. I confirm the row in Table 3 for the member I am actually designing.

## J4. Compression members.

**Speak this.** The design compressive strength is

P_d = A_e f_cd

f_cd = χ f_y / γ_m0, not greater than f_y / γ_m0

χ is the stress-reduction factor from the buckling class. The non-dimensional slenderness is

λ = √(f_y / f_cc), with f_cc = π² E / (K L / r)²

E = 2×10⁵ N/mm². K L / r is the slenderness. The imperfection factor α depends on the buckling class a, b, c, or d. A hot-rolled I-section buckles about the minor axis on a less favourable curve than about the major axis. I do not use one curve for both axes.

**Euler is the upper shelf, not the design load.** f_cc is the elastic critical stress. χ pulls the design stress down because of residual stress, initial bow, and eccentricity. A column at slenderness 40 still has χ below 1. Using the Euler load as the design strength is unsafe, and it is not IS 800.

**Effective length.** Table 11 gives design values that are not identical to the ideal Euler cases. Both ends fixed is 0.65 L in the table, not 0.50 L. Both ends pinned is 1.0 L. One end fixed and one free is 2.0 L. One end fixed and one hinged is 0.80 L. These values apply when the restraints match the table’s assumptions. A software model with a rigid base spring of infinite stiffness will produce a lower effective length than the site, where the base plate and the anchor bolts rotate. I would rather use 0.80 L or 0.65 L from a restraint I believe than 0.50 L from a support I have idealised.

**Maximum slenderness.** A member carrying compression from dead and imposed load is limited to 180. A member carrying compression only from wind or earthquake in the relevant combination is limited to 250. These are Table 3 limits.

**Built-up members.** Lacing or battens make two shapes act together. The lacing is designed for the shear that the code requires me to assume, not for zero shear, because a “purely axial” built-up column still has imperfection shear. The angle of a lacing bar is kept between 40° and 70° to the axis. A lacing bar itself must not be slender. Battens are plates and are checked as short beams. I do not draw lacings as decoration.

## J5. Beams.

**Speak this.** A beam is checked for bending, for shear, for their interaction if the shear is high, for web buckling and web crippling under concentrated loads, for lateral-torsional buckling if the compression flange is not held, and for deflection.

**Laterally supported, plastic or compact.**

M_d = β_b Z_p f_y / γ_m0, but not more than 1.2 Z_e f_y / γ_m0

β_b = 1 for a plastic or compact section. The 1.2 Z_e cap stops an optimistic plastic modulus from being used without limit. For a semi-compact section, M_d = Z_e f_y / γ_m0.

**Numerical.** Z_p = 800 × 10³ mm³, Z_e = 700 × 10³ mm³, f_y = 250, plastic section, laterally supported.

Z_p f_y / γ_m0 = 800×10³ × 250 / 1.10 = 181.8 kN·m

1.2 Z_e f_y / γ_m0 = 1.2 × 700×10³ × 250 / 1.10 = 190.9 kN·m

M_d = 181.8 kN·m. The plastic modulus governs, not the cap.

**Shear.**

V_d = A_v f_y / (√3 γ_m0)

For a rolled I-section, A_v is the full depth times the web thickness. If the design shear is not more than 0.6 V_d, the bending strength is not reduced. If it is more, the web area that is busy with shear is removed from the plastic modulus and the moment capacity drops. A short, heavily loaded beam fails this interaction. A long beam usually fails deflection or bending first.

**Example of shear capacity.** Web 300 mm by 8 mm, f_y = 250. A_v = 2,400 mm².

V_d = 2,400 × 250 / (√3 × 1.10) = 315 kN.

**Laterally unsupported beam.** The compression flange can buckle sideways and twist. The design bending stress f_bd is reduced according to the non-dimensional lateral-torsional slenderness, using the extreme compression fibre stress and the effective length of the compression flange between lateral restraints. A concrete slab that is connected to the top flange, and that stays in contact, braces that flange for downward load. It does not brace the bottom flange. Under hogging, the bottom flange is in compression and needs its own restraint. This is the steel version of the RCC statement that hogging steel is the steel over the support.

**Deflection, Table 6, the rows I will quote.**

| Member and finish | Limit |
| --- | --- |
| Purlin or girt, elastic cladding | span / 150 |
| Purlin or girt, brittle cladding | span / 180 |
| Simple-span beam, live load, elastic cladding | span / 240 |
| Simple-span beam, live load, brittle cladding | span / 300 |
| Cantilever, live load, elastic cladding | span / 120 |
| Cantilever, live load, brittle cladding | span / 150 |

A manually operated crane girder is held to span/500 vertically, and electrically operated cranes are tighter. Lateral building drift under wind is a separate row of the same table. I read that row for the cladding type rather than borrow the seismic drift limit from IS 1893. The two codes are not substitutes.

**Web crippling and web buckling.** A concentrated reaction on a thin web crushes it locally or buckles it as a short strut. Bearing stiffeners are provided when the web alone is not enough. An intermediate stiffener and a bearing stiffener are not the same detail. The bearing stiffener must be fitted to the flange that receives the load.

## J6. Bolted connections.

**Speak this.** Ordinary bolts are bearing-type. The design strength is the smaller of the shear strength and the bearing strength. High-strength friction-grip bolts can be designed not to slip at service load, or as bearing-type after slip. I say which one I am using.

**Shear.**

V_nsb = (f_u / √3) (n_n A_nb + n_s A_sb)

V_dsb = V_nsb / γ_mb

n_n is the number of shear planes through the threads, A_nb the net tensile stress area. n_s is the number of shear planes through the shank, A_sb the shank area. A bolt in double shear has two shear planes. If the threads intercept a plane, that plane uses the smaller area. Putting the threads outside the shear plane is a real detailing instruction, not a drawing-office fuss.

**Bearing.**

V_npb = 2.5 k_b d t f_u

k_b is the smallest of e / (3 d_0), p / (3 d_0) − 0.25, f_ub / f_u, and 1.0. A short end distance reduces the bearing strength. The plate thickness t and the plate ultimate strength f_u are those of the plate that is bearing, and the check is also made against the bolt. The smaller value governs.

**Tension on a bolt.**

The nominal tensile strength is 0.90 f_ub A_nb, not exceeding the shank-yielding limit f_yb A_sb γ_mb / γ_m0. Divide by γ_mb for the design value.

**Combined shear and tension.**

(V / V_d)² + (T / T_d)² ≤ 1

**Pitch and edge distance.** Minimum pitch is 2.5 times the nominal bolt diameter. Minimum edge distance is 1.7 times the hole diameter for a sheared or hand-flame-cut edge, and 1.5 times the hole diameter for a rolled, sawn, or machine-flame-cut edge. Maximum pitch in a tension or compression member is 16 t or 200 mm, and it is tighter, 12 t or 200 mm, where the bolts stagger in the direction of stress or where the member is in compression, as the clause separates those cases. Maximum edge distance is 12 t ε. I use these as the speaking values and I confirm the exact sentence of clause 10.2 for a joint that is painted or exposed to weather, because the code reduces the maximum pitch in corrosive conditions.

**Friction-grip.** The slip resistance is μ_f n_e K_h F_o / γ_mf. F_o is the minimum bolt tension, 0.70 f_ub times the net tensile area. μ_f is the slip factor of the faying surface from Table 20. A mill-scale surface and a blasted surface are not given the same μ. I do not remember one lucky 0.45 for every job. K_h is 1.0 for standard clearances and is reduced for oversized holes. The number n_e is the number of friction interfaces. A lap joint has one. A double-cover butt joint has two.

**Follow-up.** A black bolt of grade 4.6 has f_ub = 400 N/mm² and f_yb = 240 N/mm². The first number is one-tenth of the grade designation times 100? Grade 4.6 means ultimate strength 400 N/mm² and a yield ratio of 0.6, so yield is 240. Grade 8.8 means 800 N/mm² ultimate and yield ratio 0.8, so yield is 640. High-strength friction-grip bolts are of the higher grade. I do not put a 4.6 bolt into a friction-grip formula.

## J7. Welds.

**Speak this.** A fillet weld is designed on its throat, not on its leg size. For the usual right-angle fillet the throat is the size divided by √2, which is 0.707 times the size. The design strength per unit length is

f_u / (√3 γ_mw) × throat thickness

f_u is the ultimate strength of the weaker part joined. γ_mw is 1.25 in the shop and 1.50 on site. A long joint, longer than 150 times the throat, is reduced.

**Size limits.** The minimum size depends on the thickness of the thicker part joined, from Table 21: 3 mm when the thicker part is up to 10 mm, 5 mm when it is over 10 mm and up to 20 mm, and larger sizes after that. The minimum size is to avoid a rapid quench of a small weld on a thick plate. The maximum size along a square edge is the thickness of the thinner part minus 1.5 mm, so the weld does not overflow the edge and so the inspector can see the fusion. Along the rounded toe of a rolled section the maximum size is three-quarters of the thickness.

**Effective length.** The effective length is the overall length minus twice the weld size. A return at a corner is good practice. A fillet shorter than four times its size is not treated as load-carrying.

**Butt weld.** A full-penetration butt weld in a plate can be designed as strong as the parent metal. Incomplete penetration is not assumed to be full strength. I write “full penetration” only if the joint preparation and the inspection can produce it.

**Follow-up.** Why is the weld metal designed with f_u / √3? The throat fails in shear. The shear yield of the von Mises criterion is f / √3. The code uses the ultimate strength of the parent metal with the weld partial factor, not the electrode marketing strength written on the packet, unless that strength is lower and governs.

## J8. Plate girders and beam-columns, in outline.

**Speak this.** A plate girder is a built-up beam. I check flange tension and compression, web shear, and the interaction when both are high. Horizontal stiffeners and vertical stiffeners divide a thin web so that it does not buckle. A bearing stiffener is designed as a strut for the reaction, with a defined length and an effective section of stiffener plus a width of web. I do not add stiffeners by a fixed spacing copied from an old drawing.

**Beam-column.** A member with axial force and moment is checked by the interaction equations of Section 9. The simple form students should be able to say is that the axial-force ratio and the moment ratios must sum, with magnification for second-order effects, to not more than 1. The code’s actual equation uses factors for the moment amplification and for the cross-section capacity. I will write clause 9.3.1 on the board from the code rather than from a mnemonic. The idea I will not miss is that a member can be safe for the axial load alone and safe for the moment alone and unsafe for the combination.

## J9. Frequently confused pairs in steel design

| Pair | Distinction to say aloud |
| --- | --- |
| γ_m0 and γ_m1 | 1.10 for yielding and for member buckling. 1.25 for fracture. |
| Plastic section and plastic design | A plastic classification allows a plastic moment. Plastic design of the frame also needs rotation capacity, lateral restraint, and clause 4.5. |
| Net area and net effective area | 2007 uses gross yielding, net rupture with the shear-lag factor β, and block shear. The 1984 single “net effective area” is not the current check. |
| Pitch and gauge | Pitch is along the line of the member. Gauge is across the line of the member. |
| Shear plane in the shank and in the thread | The shank area is larger. A thread in the shear plane reduces the bolt value. |
| Slip resistance and bearing strength | Slip resistance is a friction check before movement. Bearing strength is a contact check after the bolt bears on the plate. |
| Lateral restraint of the top flange and of the bottom flange | A slab braces the flange it is fixed to. Hogging puts the compression in the other flange. |
| Euler effective length 0.5 L and Table 11 value 0.65 L | 0.5 L is ideal. 0.65 L is the design value for both ends restrained in direction. |

## J10. A design answer’s last sentence

I give the governing strength, I say which of the three tension modes or which buckling axis governed, and I say the deflection or the slenderness as a separate sentence. A steel answer that stops at M_d and never mentions lateral restraint is an incomplete design. A concrete answer that stops at A_st and never mentions shear, development, and cover is an incomplete design. That is the standard I would mark to, and it is the standard I expect the panel to use.

---

# End of Part 2

Next file, when written: `03-PART-3.md`.

Part 3 starts with Prestressed Concrete: the difference between pre-tensioning and post-tensioning, the stress concept σ = P/A ± P e y / I, losses, the pressure line, and why the concrete is put into compression before the service load arrives. It then takes Building Materials, Concrete Technology, and Construction Technology, including the site and laboratory tests that a panel asks immediately after an RCC design question: slump, cubes, water-cement ratio, honeycombing, and cover.

Tick Structural Analysis, RCC, and Steel on the checklist in `00-INDEX-AND-CHECKLIST.md` only after you can do, without notes, one indeterminacy count, one moment-distribution or slope-deflection numerical, one singly reinforced beam with shear, and one tension-member or beam check to IS 800.
