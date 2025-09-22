document.addEventListener('DOMContentLoaded', () => {
    console.log('rules.js loaded');

    const rulesData = {
        principles: [
            {
                title: 'Strategy Phase',
                content: `
                <div id="section-strategy" class="row basic-rules">
                    <div class="section">Strategy phase</div>
                    <div class="col-12 intro">
                        <p>The strategy phase happens at the start of each turning point and is resolved in this order: <b>1. Initiative</b> → <b>2. Ready</b> → <b>3. Gambit</b>.</p>
                    </div>
                    <div class="col-12 strategy-rule">
                        <h3 id="strategy-title-2" class="rules-title mt-3"><i class="bi bi-1-circle-fill"></i> Initiative</h3>
                        <ul>
                            <li>The player with initiative activates first in the turning point and decides the order of resolution for rules that would happen at the same time.</li>
                            <li>In the first turning point, who has initiative is determined by the game sequence of your mission pack.</li>
                            <li>In subsequent turning points, players roll off and the winner decides who has initiative. If the roll-off is a tie, the player who didn’t have initiative in the previous turning point decides who has initiative (this takes precedence over roll-offs and ties).</li>
                        </ul>
                        <p><em>In some mission packs you will also determine initiative when setting up the battle. The player with initiative decides the order of resolution for simultaneous rules that happen before the battle begins.</em></p>
                    </div>
                    <div class="col-12 strategy-rule">
                        <h3 id="strategy-title-3" class="rules-title mt-3"><i class="bi bi-2-circle-fill"></i> Ready</h3>
                        <ul>
                            <li>Each player gains 1 Command point (CP). In each turning point after the first, the player who doesn’t have initiative gains 2CP instead. Players keep CP until spent.</li>
                            <li>Each player readies all friendly operatives.</li>
                        </ul>
                        <p><em>CP are a valuable resource used to activate additional rules called ploys.</em></p>
                        <p><em>An order token with the lighter side up shows an operative as ready.</em></p>
                    </div>
                    <div class="col-12 strategy-rule">
                        <h3 id="strategy-title-4" class="rules-title mt-3"><i class="bi bi-3-circle-fill"></i> Gambit</h3>
                        <ul>
                            <li>Starting with the player who has initiative, each player alternates either using a <b>STRATEGIC GAMBIT</b> or passing.</li>
                            <li>Repeat this process until both players have passed in succession.</li>
                            <li>Strategy ploys are the most common <b>STRATEGIC GAMBIT</b>, but any rule labelled <b>STRATEGIC GAMBIT</b> can be used. You cannot use each <b>STRATEGIC GAMBIT</b> more than once per turning point.</li>
                        </ul>
                    </div>
                </div>`
            },
            {
                title: 'Firefight Phase',
                content: `
                <div id="section-firefight" class="row basic-rules">
                    <div class="section">Firefight phase</div>
                    <div class="col-12 intro">
                        <p>The player who has initiative activates a ready friendly operative. Once that activation ends, their opponent activates one of their ready friendly operatives. The players repeat this process, alternating activations until all of one player’s operatives are expended, at which point they can <b>counteract</b> between their opponent’s remaining activations. Once all operatives are expended, the Firefight phase ends.</p>
                    </div>
                    <div class="col-12 firefight-rule">
                        <h3 id="firefight-title-2" class="rules-title mt-3">When a friendly operative is activated:</h3>
                        <div class="d-flex flex-column gap-2">
                            <div class="d-flex align-items-center justify-content-center flex-wrap gap-2">
                                <div class="border border-2 rounded px-3 py-2 fw-semibold">1. Determine order</div>
                                <div class="fs-4">→</div>
                                <div class="border border-2 rounded px-3 py-2 fw-semibold">2. Perform actions</div>
                            </div>
                            <p class="text-center my-1"><em>Repeat until all operatives are expended</em></p>
                            <div class="d-flex align-items-center justify-content-center flex-wrap gap-2">
                                <div class="border border-2 rounded px-3 py-2 fw-semibold bg-light">Next player activates</div>
                                <div class="fs-4">→</div>
                                <div class="border border-2 rounded px-3 py-2 fw-semibold">3. Expended</div>
                            </div>
                            <p class="mt-2"><em>Are all your operatives expended, but not your opponent’s? <b>Counteract</b>.</em></p>
                        </div>
                    </div>
                    <div class="col-12 firefight-rule">
                        <h3 id="firefight-title-3" class="rules-title mt-3"><i class="bi bi-1-circle-fill"></i> Determine order</h3>
                        <ul>
                            <li>Select the operative’s order (Engage or Conceal). It keeps this order until it’s next activated.</li>
                        </ul>
                        <p><b>Engage:</b> The operative can perform actions as normal and can counteract.</p>
                        <p><b>Conceal:</b> The operative cannot perform <b>Shoot</b> or <b>Charge</b> actions, and it cannot counteract. However, while in cover it isn’t a valid target.</p>
                        <p><em>Giving your operatives the right order is key. As you play a few games, you’ll gain a greater understanding of when to use an Engage order and when to use a Conceal order.</em></p>
                    </div>
                    <div class="col-12 firefight-rule">
                        <h3 id="firefight-title-4" class="rules-title mt-3"><i class="bi bi-2-circle-fill"></i> Perform actions</h3>
                        <ul>
                            <li>The operative performs actions. While doing so it is the active operative.</li>
                            <li>Each action costs Action points (AP), and you cannot spend more AP during an operative’s activation than its Action point limit (APL). In addition, an operative cannot perform the same action more than once during its activation—this is called <em>action restrictions</em>. Some rare rules change the cost of actions: regardless of how many AP changes affect an action, the minimum is always 0AP. This minimum takes precedence over all AP changes.</li>
                            <li>You don’t need to declare all the operative’s actions when it’s activated. Instead, perform one action and then decide the next after seeing the result.</li>
                            <li>If an action is declared or begun but cannot be completed, the action is cancelled. Revert to the game state before that action. For example, if an operative has moved but cannot complete the move, return it to where it was before moving; it hasn’t performed that action and you haven’t spent AP on it.</li>
                        </ul>
                        <p><em>Example: an operative with APL 2 could <b>Reposition</b> (1AP) and <b>Shoot</b> (1AP), totalling 2AP; but couldn’t <b>Fall Back</b> (2AP) and <b>Shoot</b> (1AP), which totals 3AP.</em></p>
                    </div>
                    <div class="col-12 firefight-rule">
                        <h3 id="firefight-title-5" class="rules-title mt-3"><i class="bi bi-3-circle-fill"></i> Expended</h3>
                        <ul>
                            <li>When you finish your operative’s activation, that operative is <b>expended</b>. While expended, an operative is not ready.</li>
                        </ul>
                        <p><em>An order token with the darker side up shows an operative as expended.</em></p>
                        <div class="border border-2 rounded p-3 mt-2">
                            <div class="fw-bold text-uppercase mb-1">Counteract</div>
                            <p>When you would activate a ready friendly operative, if all your operatives are expended but your opponent still has ready operatives, you can select an expended friendly operative with an <b>Engage</b> order to perform a <b>free</b> 1AP action. Each operative can only counteract once per turning point, and cannot move more than 2" while counteracting (this is not a change to its Move stat and takes precedence over all other rules).</p>
                            <p>Counteracting is optional; you can choose not to. In either case, activation alternates back to your opponent afterwards.</p>
                            <p><em>Counteracting isn’t an activation, it’s instead of activating. This difference is important; for instance, it means action restrictions won’t apply.</em></p>
                        </div>
                    </div>
                </div>`
            },
            {
                title: 'Datacards',
                content: `
                <div id="section-datacards" class="row basic-rules">
                    <div class="section">Datacards</div>
                    <div class="col-12 intro">
                        <p>Datacards contain specific rules for each operative, including key stats.</p>
                        <img src="./resources/game_rules_files/datacard-example.png" class="datacard-img img-fluid rounded" alt="Datacard">
                    </div>
                    <div class="col-12 datacards-rule">
                        <h3 id="datacards-title-2" class="rules-title mt-3"><i class="bi bi-1-circle-fill"></i> Agent type</h3>
                    </div>
                    <div class="col-12 datacards-rule">
                        <h3 id="datacards-title-3" class="rules-title mt-3"><i class="bi bi-2-circle-fill"></i> Operative stats</h3>
                        <ul>
                            <li><i class="icon-apl"></i><b>APL (Action point limit):</b> The total cost of actions an operative can perform during its activation, and a stat used to determine control of markers. Some rare rules change an operative’s APL. Regardless of how many APL stat changes an operative is affected by, the total can never be more than -1 or +1 from its normal APL. This takes precedence over all stat changes.<p><em>If an operative has an APL of 2, and two rules say to add 1 to the operative’s APL, it would have an APL of 3.</em></p>
                            </li>
                            <li><i class="icon-move"></i><b>Move:</b> The operative’s move distance, used when performing the <b>Reposition</b>, <b>Fall Back</b> and <b>Charge</b> actions. An operative’s Move stat can never be changed to less than 4”. This takes precedence over all stat changes.<p><em>If an operative’s stats are changed during an action, apply the change once the action has been completed.</em></p>
                            </li>
                            <li><i class="icon-move"></i><b>Save:</b> The result required for successful defence dice whenever another operative is shooting the operative.<p><em>Note that a higher numbered Hit and Save stat is worse because your chance of rolling a success decreases. This is important if a rule requires you to improve or worsen such a stat. For example, a 4+ Hit stat worsened by 1 is 5+.</em></p>
                            </li>
                            <li><i class="icon-wounds"></i><b>Wounds:</b> The operative’s starting number of wounds, which is reduced as damage is inflicted upon it.</li>
                        </ul>
                    </div>
                    <div class="col-12 datacards-rule">
                        <h3 id="datacards-title-4" class="rules-title mt-3"><i class="bi bi-3-circle-fill"></i> Weapon stats</h3>
                        <ul>
                            <li>The kill team selection pages in your kill team’s rules specify what weapons an operative has. If it doesn’t specify, an operative has all the weapons on its datacard.</li>
                            <li><i class="icon-shoot"></i><i class="icon-attack"></i> - <b>Weapon type:</b> <i class="icon-shoot"></i> are ranged weapons for whenever an operative is shooting, <i class="icon-attack"></i> are melee weapons for whenever an operative is fighting or retaliating.</li>
                            <li><b>Atk:</b> The number of attack dice to roll whenever an operative uses this weapon.</li>
                            <li><b>Hit:</b> The result required for successful attack dice whenever an operative uses this weapon.</li>
                            <li><b>Dmg:</b> The damage each attack dice inflicts with this weapon. The first value is its Normal Dmg stat (damage from a normal success), the second value is its Critical Dmg stat (damage from a critical success).</li>
                            <li>Sometimes different weapons will have the same primary name but different secondary names, represented in brackets, e.g. “plasma gun (standard)” and “plasma gun (supercharge)”. These are effectively separate profiles of the same weapon, but used as different weapons. If a rule refers to just the primary name, it includes all weapons with that primary name.</li>
                        </ul>
                    </div>
                    <div class="col-12 datacards-rule">
                        <h3 id="datacards-title-5" class="rules-title mt-3"><i class="bi bi-5-circle-fill"></i> Additional rules</h3>
                        <ul>
                            <li>Additional rules the operative has.</li>
                            <li>Unique actions that can be performed by the operative. Actions are explained <a href="#" class="goToTabAndSection" data-tab="actions-tab">here</a>.</li>
                        </ul>
                    </div>
                    <div class="col-12 datacards-rule">
                        <h3 id="datacards-title-6" class="rules-title mt-3"><i class="bi bi-6-circle-fill"></i> Keywords</h3>
                        <ul>
                            <li>Used to identify the operative for rules – some rules will only affect operatives with the relevant keywords.</li>
                            <li>Shown in <b>KEYWORD BOLD</b> font.</li>
                            <li>Keywords in orange with a skull symbol, e.g. <span class="faction">TEMPESTUS AQUILON</span>, are faction keywords – used to identify all operatives from that kill team.</li>
                        </ul>
                    </div>
                    <div class="col-12 datacards-rule">
                        <h3 id="datacards-title-7" class="rules-title mt-3"><i class="bi bi-7-circle-fill"></i> Bases</h3>
                        <p>Bases size in mm.</p>
                    </div>
                </div>`
            },
            {
                title: 'Key Principles',
                content: `
                <div id="section-principles" class="row basic-rules">
                    <div class="section">Key Principles</div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-1" class="rules-title mt-3">Bases</h3>
                        <p class="intro">All operatives are on bases. The base is an important part of the miniature for rules purposes, in particular measuring distances. Each operative’s base size is specified on its datacard. The sides of different bases can touch, but a base cannot be placed on another. Friendly operatives can move through other friendly operatives (the base and the miniature), but not through enemy operatives. Bases cannot move through terrain, or be over the edge of the killzone.</p>
                        <p><em>As you play through your first few games, you’ll gain better context for applying key principles, and can simply refer back to them when needed.</em></p>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-2" class="rules-title mt-3">Control Range</h3>
                        <p class="intro">Many rules relate to control range such as moving, fighting and using cover. Something is within an operative’s control range if it’s visible to and within 1" of that operative.</p>
                        <p>Control range between operatives is mutual, therefore operatives are within each other’s control range if one of them is visible to and within 1" of the other.</p>
                        <p><em>Imagine control range as an area of interaction the operative has with things close to it.</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/control-range-1.png" class="figure-img img-fluid rounded" alt="Control Range Example">
                                    <p>Operatives A and B are within each other’s control range.</p>
                                    <p>The terrain is within both operative B and C’s control range.</p>
                                    <p>Because of the terrain, operative B is not visible to operative C, and vice versa, therefore they are not within each other’s control range.</p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-3" class="rules-title mt-3">Cover</h3>
                        <p class="intro">Cover is determined from one operative to another, usually when one of them is shooting. An operative is in cover if there’s intervening terrain within its control range. However, it cannot be in cover within 2" of the other operative. Intervening is explained <a href="#" class="goToSection" data-target="#principles-title-8">here</a>.</p>
                        <p><em>An operative in cover with a Conceal order is not a valid target. An operative in cover with an Engage order is a valid target, but has a cover save (see <b>Shoot</b> action <a href="#" class="goToTabAndSection" data-tab="actions-tab" data-target="#shoot-action">here</a>).</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/cover-example-1.png" class="figure-img img-fluid rounded" alt="Cover Example">There’s intervening terrain within operative A’s control range, therefore it’s in cover.</figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/cover-example-2.png" class="figure-img img-fluid rounded" alt="Cover Example">There’s intervening terrain, but it’s not within operative A’s control range, therefore it’s not in cover.</figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/cover-example-3.png" class="figure-img img-fluid rounded" alt="Cover Example">There’s terrain within operative A’s control range, but the terrain is not intervening, therefore it’s not in cover.</figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/cover-example-4.png" class="figure-img img-fluid rounded" alt="Cover Example">There’s intervening terrain within operative A’s control range, but operative B is within 2" of operative A, therefore it’s not in cover.</figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-4" class="rules-title mt-3">Damage</h3>
                        <p class="intro">When damage is inflicted on an operative, reduce their wounds by that amount. An operative’s starting number of wounds is determined by its Wounds stat (<a href="#" class="goToSection" data-target="#section-datacards">see datacards</a>). If an operative’s wounds are reduced to 0 or less, it’s incapacitated, then removed from the killzone.</p>
                        <p>While an operative has fewer than its starting wounds remaining, it’s wounded. While it has fewer than half its starting wounds remaining, it’s also injured. Subtract 2" from the Move stat of injured operatives and worsen the Hit stat of their weapons by 1.</p>
                        <p><em>Keep track of each operative’s remaining wounds with dice, tokens or by writing it down.</em></p>
                        <p><em>‘Incapacitated’ and ‘removed from the killzone’ are separate. Some rules take effect when an operative is incapacitated, but before it’s removed.</em></p>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-5" class="rules-title mt-3">Datacards</h3>
                        <p class="intro">Datacards contain specific rules for each operative, including key stats.</p>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-6" class="rules-title mt-3">Dice (D6, D3)</h3>
                        <p class="intro">Use 6-sided dice to determine the outcome of various rules. This will often require x+, where x is the lowest possible result, e.g., 3+. Sometimes a result within a range will be required, e.g., 1-3. Some rare rules require you to roll a D3. To do so, roll one D6 and halve the result (rounding up). Some require xD6 or xD3 (e.g., 2D6 or 3D3). Roll x number of dice and add the results together. Some require D6+x or D3+x (e.g., D6+2 or D3+3).</p>
                        <p>Some rules allow you to re-roll a dice roll. You can never re-roll a dice roll more than once, and you cannot select the original result, even if the new result is worse. If it’s an attack or defence dice, you re-roll before it’s retained or discarded. If you can re-roll multiple different dice, you can do this in any order, including seeing the result of one re-roll before deciding on the next. If multiple players can re-roll dice at the same time (e.g., during a <b>Fight</b> action), they alternate either re-rolling a dice or passing until they both pass in succession, starting with the player with initiative (this takes precedence over initiative and rules that would happen at the same time).</p>
                        <p><em>For example, if a 4+ is required, a dice result of 4, 5 or 6 fulfils this, and if a 1-4 is required, a dice result of 1, 2, 3 or 4 fulfils this.</em></p>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-7" class="rules-title mt-3">Distances</h3>
                        <p class="intro">Various rules have a distance requirement in inches. When measuring to and from something, do so from the closest part of it. For an operative, do so from its base, ignoring all parts of its miniature. When measuring to and from an area of the killzone, measure the horizontal distance only (in other words, look from above to ignore the vertical distance).</p>
                        <p>If a rule requires something to be ‘within’ a distance, the requirement is fulfilled if any part of it is that distance or less. If a rule requires something to be ‘wholly within’ a distance, the requirement is fulfilled if every part of it is that distance or less. An operative is always within and wholly within distance requirements of itself and a marker it’s carrying. If an operative is carrying a marker, that marker is the same distance as that operative.</p>
                        <p><em>Operatives within a certain distance of an operative that’s carrying a marker are also within the same distance of that marker.</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/distances-example-1.png" class="figure-img img-fluid rounded" alt="Distance Example">Distance measuring example: Operative B is within 2" of operative A. The objective marker is within 2" of operative A. Operative C is wholly within 2" of operative A.</figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-8" class="rules-title mt-3">Equipment</h3>
                        <p class="intro">Equipment are additional rules you can select before the battle, as specified in your game sequence (<a href="#" class="goToTabAndSection" data-tab="gequipment-tab">see equipment</a>). Universal equipment can be selected for any kill team whereas faction equipment is specific. Each player cannot select each equipment option more than once per game.</p>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-9" class="rules-title mt-3">Intervening</h3>
                        <p class="intro">Rules such as cover and obscured require you to determine if something is intervening, e.g., terrain. Most of the time this is easily determined – if it’s between the operative and the intended target, it’s intervening. Sometimes this will be unclear, so we use targeting lines.</p>
                        <p>To use targeting lines, the operative’s player draws imaginary straight lines 1mm in diameter from any point of its base to every facing part of the intended target’s base. Anything at least one of these lines cross is intervening. Anything all of these lines cross is wholly intervening.</p>
                        <p><em>The operative’s player decides from which point of the base targeting lines are drawn from. This can allow the operative to get a more favourable targeting angle — imagine the operative leaning right or left as appropriate.</em></p>
                        <p><em>Intervening is usually determined from one operative to another, but some rare rules will require you to determine it from other things such as markers. In such instances, treat all parts of that thing as the ‘base’ when determining this.</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/intervening-example-1.png" class="figure-img img-fluid rounded" alt="Intervening Example">Targeting lines cross terrain, therefore it’s intervening.</figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/intervening-example-2.png" class="figure-img img-fluid rounded" alt="Intervening Example">Due to where operative A’s player has decided to draw the targeting lines from, the terrain is not intervening.</figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/intervening-example-3.png" class="figure-img img-fluid rounded" alt="Intervening Example">
                                    <p>Most commonly, targeting lines can be drawn in a two-dimensional (top down) manner for ease. However, if there’s a difference in height between the operatives (e.g., one of them is on Vantage terrain), targeting lines should be drawn in a three-dimensional manner.</p>
                                    <p>None of these targeting lines cross terrain feature A, therefore it’s not intervening.</p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-10" class="rules-title mt-3">Keywords</h3>
                        <p class="intro">Keywords are an identification method for certain rules. You will most commonly use keywords with operatives (<a href="#" class="goToSection" data-target="#principles-title-4">see datacards</a>) – some rules will only affect operatives with the relevant keywords.</p>
                        <p>Some rare rules also have keywords, e.g., <b>SUPPORT</b> or <b>STRATEGIC GAMBIT</b>. These keywords mean nothing on their own, but other rules interact with them. Keywords are shown in <b>KEYWORD BOLD</b> font. Those in orange with a skull symbol, e.g., <span class="faction">TEMPESTUS AQUILON</span>, are faction keywords – used to identify all operatives/rules from that kill team.</p>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-12" class="rules-title mt-3">Markers</h3>
                        <p class="intro">Markers are placed in precise locations (this must be a location in which they can be placed) and impact the game and operatives around them. They can be placed underneath operatives (temporarily remove operatives to do so), and operatives can be placed upon them. Objective markers are 40mm in diameter. All other markers are 20mm in diameter. Some markers are known as mission markers. This means nothing on its own, but other rules interact with it.</p>
                        <p>Operatives conresources markers within their control range. Friendly operatives control a marker if the total APL of those conresourcesing it is greater than that of enemy operatives, but control cannot change during an action. While an operative is carrying a marker (see <b>Pick Up Marker</b> <a href="#" class="goToTabAndSection" data-tab="actions-tab" data-target="#pick-up-marker-action">here</a>), it conresourcess and controls that marker, and is the only operative that can.</p>
                        <p><em>Objective markers are the most common marker, representing vital locations in the killzone. Controlling them is often required to achieve victory.</em></p>
                        <p><em>It’s fine to use a miniature to represent a marker, but have a normal marker available if it creates rules issues (e.g., it’s too big).</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/markers-example-1.png" class="figure-img img-fluid rounded" alt="Markers Example">Example of markers in play. Only three operatives conresources the objective marker, as it isn’t within control range of the orange operative on the left (the terrain feature prevents it from being visible). The total APL of the orange operatives conresourcesing the objective marker is 2. The total APL of the white operatives conresourcesing it is 4, so they control it.</figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-13" class="rules-title mt-3">Obscured</h3>
                        <p class="intro">Obscured is determined from one operative to another, usually when one of them is shooting. An operative is obscured if there’s intervening Heavy terrain that’s more than 1” from both operatives. However, it cannot be obscured by intervening Heavy terrain that’s within 1” of either operative. Intervening is explained <a href="#" class="goToSection" data-target="#principles-title-8">here</a>.</p>
                        <p>When an operative is shooting, if the target operative is obscured:</p>
                        <ul>
                            <li>The attacker must discard one success of their choice instead of retaining it.</li>
                            <li>All the attacker’s critical successes are retained as normal successes and cannot be changed to critical successes (this takes precedence over all other rules).</li>
                        </ul>
                        <p><em>Obscured is when an operative is a valid target, but intervening obstacles (usually terrain) make it a less efficient target. Imagine the operative having to target the enemy through a ruin or distant window.</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/obscured-example-1.png" class="figure-img img-fluid rounded" alt="Obscured Example">Operative B is visible to operative A through a window. However, there’s intervening Heavy terrain more than 1” from both operatives, therefore operative B is obscured.</figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/obscured-example-2.png" class="figure-img img-fluid rounded" alt="Obscured Example">There’s intervening Heavy terrain, but it’s within 1” of A, therefore operative B is not obscured.</figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/obscured-example-3.png" class="figure-img img-fluid rounded" alt="Obscured Example">There’s intervening Heavy terrain. Whilst parts of it are within 1” of the operatives, part of it isn’t, therefore operative B is obscured.<p><em>In other words, an operative being within 1" of a terrain feature doesn’t prevent the whole terrain feature from being obscuring, only the part within 1" of the operative.</em></p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-14" class="rules-title mt-3">Operatives</h3>
                        <p class="intro">Operatives are the Citadel miniatures used in the game. Your operatives are friendly operatives, and your opponent’s operatives are enemy operatives.</p>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-15" class="rules-title mt-3">Orders</h3>
                        <div class="row">
                            <div class="col-2"><img src="./resources/game_rules_files/order-engage.png" class="figure-img img-fluid rounded" alt="Order"></div>
                            <div class="col-10">Engage: The operative can perform actions as normal and can counteract.</div>
                        </div>
                        <div class="row">
                            <div class="col-2"><img src="./resources/game_rules_files/order-conceal.png" class="figure-img img-fluid rounded" alt="Order"></div>
                            <div class="col-10">Conceal: The operative cannot perform <b>Shoot</b> and <b>Charge</b> actions, and it cannot <a href="#" class="goToTabAndSection" data-tab="actions-tab" data-target="#counteract-action">counteract</a>. However, it’s not a valid target while it’s in cover.</div>
                        </div>
                        <div class="row">
                            <div class="col-12">
                                <p>Operatives are given a Conceal order when they are set up before the battle. You can change an operative’s order whenever it’s activated.</p>
                                <p>Order tokens have two sides. The lighter side shows an operative is ready (it can be activated in the Firefight phase) and the darker side shows an operative is expended (it has been activated in the Firefight phase).</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-16" class="rules-title mt-3">Ploys</h3>
                        <p class="intro">Players can spend CP on ploys to gain rules bonuses at the opportune moment. Unless otherwise specified, all ploys cost 1CP. There are two types of ploys:</p>
                        <ul>
                            <li>Every strategy ploy is a <b>STRATEGIC GAMBIT</b> (used in the Gambit step of the Strategy phase). Some apply rules that are resolved “immediately”; otherwise, they apply rules that last until the end of the turning point.</li>
                            <li>Firefight ploys are used in the Firefight phase and apply rules as the ploy specifies.</li>
                        </ul>
                        <p>All players have access to the Command Re-roll firefight ploy below and the ploys in their kill team’s rules. Other than Command Re-roll, each player cannot use each ploy more than once per turning point.</p>
                        <div class="tacop card infiltration" data-type="tactical">
                            <div class="archetype ploys position-relative d-flex justify-content-between"><span class="ploy-name">Command Re-Roll</span><span class="ploy-cps">1CP</span></div>
                            <div class="middle">
                                <div class="description py-2">Use this firefight ploy after rolling your attack or defence dice. You can re-roll one of those dice.</div>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-17" class="rules-title mt-3">Precedence</h3>
                        <p class="intro">Some rare rules will conflict with each other, so it must be established which takes precedence. In order of priority, a rule takes precedence if:</p>
                        <ol>
                            <li>It specifically says so.</li>
                            <li>The online designer’s commentary says so.</li>
                            <li>It’s not found in the core book (i.e., other rules take precedence over core book rules).</li>
                            <li>It says "cannot".</li>
                            <li>The player with initiative decides.</li>
                        </ol>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-18" class="rules-title mt-3">Roll-off</h3>
                        <p class="intro">If a rule requires a roll-off, both players roll one D6 and whoever has the highest wins the roll-off. If there’s a tie, roll-off again.</p>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-19" class="rules-title mt-3">Tokens</h3>
                        <p class="intro">Tokens are used to help you keep track of rules effects. They are often placed next to the relevant operative, but can be moved to make space for other operatives and markers as necessary. They are removed when the tracked rules effect ends.</p>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-20" class="rules-title mt-3">Valid Target</h3>
                        <p class="intro">Some rules require you to select a valid target for an operative. This is most common when an operative is shooting, but some rare rules require it too. If the intended target has an Engage order, it’s a valid target if it’s visible to the operative. If the intended target has a Conceal order, it’s a valid target if it’s visible to the operative and not in cover.</p>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-21" class="rules-title mt-3">Visible</h3>
                        <p class="intro">For something to be visible, the operative must be able to see it. To check visibility, look from behind the operative and determine if you can draw an unobstructed straight line 1mm in diameter from its head to any part of what it’s trying to see. Ignore operatives’ bases when determining this. An operative is always visible to itself. The enemy operative is visible in both images below, even when partially behind the nearby ruin.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/visible-example-1.png" class="figure-img img-fluid rounded" alt="Visible Example">Full visibility example.</figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/visible-example-2.png" class="figure-img img-fluid rounded" alt="Visible Example">Partial visibility example.</figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 principles-rule">
                        <h3 id="principles-title-22" class="rules-title mt-3">Killzone Floor</h3>
                        <p class="intro">The killzone floor is the lowest level of the killzone (i.e., the game board). Anything that’s on a marker that’s on the killzone floor is also on the killzone floor.</p>
                    </div>
                </div>`
            }
        ],
        actions: [
            {
                title: 'Universal Actions',
                content: `
                <div id="section-actions" class="row basic-rules">
                    <div class="section">Universal Actions</div>
                    <div class="col-12 intro">
                        <p>Actions have effects (<span class="icon-yes icon-inline"></span>) and conditions (<span class="icon-no icon-inline"></span>). <span class="icon-no icon-inline"></span> are conditions that must be fulfilled for the operative to perform that action, whilst <span class="icon-yes icon-inline"></span> are effects when an operative is performing that action, including any requirements when doing so. There are four different types of actions: universal, unique, mission and free.</p>
                        <ul>
                            <li><b>Universal actions</b> are the most common actions you will use and can be performed by all operatives unless specified otherwise. The main universal actions can be found below.</li>
                            <li><b>Unique actions</b> are rarer actions in your kill team’s rules. Only specified operatives can perform them.</li>
                            <li><b>Mission actions</b> are specific to the mission or killzone you are playing. If there are any, they will be in your mission pack, killzone rules or the equipment you’ve selected.</li>
                            <li><b>Free actions</b> can only be performed when another rule specifies, and the following rules apply:
                                <ul>
                                    <li>The conditions of the action must be met.</li>
                                    <li>It does not cost the operative any additional AP to perform the action.</li>
                                    <li>The operative would still count as performing the action for all other rules purposes. For example, if it performed the action during its activation, it wouldn’t be able to perform it again during that activation.</li>
                                </ul>
                            </li>
                        </ul>
                        <p><em>If an operative performs a free action outside of their activation, it does not prevent them from performing that action during their activation, or vice versa.</em></p>
                    </div>
                    <div class="col-xs-12 basic-rules">
                        <h3 id="reposition-action" class="rules-title mt-3">Reposition</h3>
                        <div class="crit-op border border-0" data-type="action">
                            <div class="middle">
                                <div class="header">
                                    <div class="name-action">Reposition</div>
                                    <div class="ap-box">1AP</div>
                                </div>
                                <div class="content">
                                    <ul>
                                        <li><span class="icon-yes"></span> Move the active operative up to its Move stat to a location it can be placed. This must be done in one or more straight-line increments, and increments are always rounded up to the nearest inch.</li>
                                        <li><span class="icon-no"></span> It cannot move within control range of an enemy operative, unless one or more other friendly operatives are already within control range of that enemy operative, in which case it can move within control range of that enemy operative but cannot finish the move there.</li>
                                        <li><span class="icon-no"></span> An operative cannot perform this action while within control range of an enemy operative, or during the same activation in which it performed the <b>Fall Back</b> or <b>Charge</b> action.</li>
                                    </ul>
                                    <p><em>Moving in increments allows for greater precision and clarity.</em></p>
                                </div>
                                <div class="row mt-3">
                                    <div class="col-12 col-md-6">
                                        <figure class="figure"><img src="./resources/game_rules_files/reposition-example-1.png" class="figure-img img-fluid rounded" alt="Heavy terrain">The operative has a Move stat of 6”. It first moves in a straight-line increment of 2” to clear the corner of a wall. It then moves in a straight-line increment of 4” — the remaining distance it can move without exceeding its Move stat.
                                            <p><em>These movements are made in straight-line increments, instead of curving around the corner.</em></p>
                                        </figure>
                                    </div>
                                    <div class="col-12 col-md-6">
                                        <figure class="figure"><img src="./resources/game_rules_files/reposition-example-2.png" class="figure-img img-fluid rounded" alt="Heavy terrain">The operative first moves in a straight-line increment of 0.5” to clear the corner of a wall, but as increments are rounded up, this is treated as 1”. It then moves in a straight-line increment of 2.75”, but again, this is rounded up to 3”. It has moved 4” in total.</figure>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 basic-rules">
                        <h3 id="dash-action" class="rules-title mt-3">Dash</h3>
                        <div class="crit-op border border-0" data-type="action">
                            <div class="middle">
                                <div class="header">
                                    <div class="name-action">Dash</div>
                                    <div class="ap-box">1AP</div>
                                </div>
                                <div class="content">
                                    <ul>
                                        <li><span class="icon-yes"></span> The same as the <b>Reposition</b> action, except don’t use the active operative’s Move stat – it can move up to 3” instead. In addition, it cannot climb during this move, but it can drop and jump.</li>
                                        <li><span class="icon-no"></span> An operative cannot perform this action while within control range of an enemy operative, or during the same activation in which it performed the <b>Charge</b> action.</li>
                                    </ul>
                                    <p><em>Since operatives cannot perform the same action more than once in their activation, Dash actions are the way operatives can move a greater distance.</em></p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 basic-rules">
                        <h3 id="fall-back-action" class="rules-title mt-3">Fall Back</h3>
                        <div class="crit-op border border-0" data-type="action">
                            <div class="middle">
                                <div class="header">
                                    <div class="name-action">Fall Back</div>
                                    <div class="ap-box">2AP</div>
                                </div>
                                <div class="content">
                                    <ul>
                                        <li><span class="icon-yes"></span> The same as the <b>Reposition</b> action, except the active operative can move within control range of an enemy operative, but cannot finish the move there.</li>
                                        <li><span class="icon-no"></span> An operative cannot perform this action unless an enemy operative is within its control range. It cannot perform this action during the same activation in which it performed the <b>Reposition</b> or <b>Charge</b> action.</li>
                                    </ul>
                                    <p><em>If an operative is activated within the control range of an enemy operative, the Fall Back action is a way to withdraw. It costs 2AP, so most operatives will not be able to perform more actions in that activation.</em></p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 basic-rules">
                        <h3 id="charge-action" class="rules-title mt-3">Charge</h3>
                        <div class="crit-op border border-0" data-type="action">
                            <div class="middle">
                                <div class="header">
                                    <div class="name-action">Charge</div>
                                    <div class="ap-box">1AP</div>
                                </div>
                                <div class="content">
                                    <ul>
                                        <li><span class="icon-yes"></span> The same as the <b>Reposition</b> action, except the active operative can move an additional 2”.</li>
                                        <li><span class="icon-yes"></span> It can move, and must finish the move, within control range of an enemy operative. If it moves within control range of an enemy operative that no other friendly operatives are within control range of, it cannot leave that operative’s control range.</li>
                                        <li><span class="icon-no"></span> An operative cannot perform this action while it has a Conceal order, if it’s already within control range of an enemy operative, or during the same activation in which it performed the <b>Reposition</b>, <b>Dash</b> or <b>Fall Back</b> action.</li>
                                    </ul>
                                    <p><em>Charge actions allow operatives to effectively pin down enemies, but since they need to be in an engagement order to do so, they may become vulnerable to enemy shooting.</em></p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 basic-rules">
                        <h3 id="pick-up-marker-action" class="rules-title mt-3">Pick Up Marker</h3>
                        <div class="crit-op border border-0" data-type="action">
                            <div class="middle">
                                <div class="header">
                                    <div class="name-action">Pick Up Marker</div>
                                    <div class="ap-box">1AP</div>
                                </div>
                                <div class="content">
                                    <ul>
                                        <li><span class="icon-yes"></span> Remove a marker the active operative controls that the <b>Pick Up</b> Marker action can be performed upon. That operative is now carrying, conresourcesing and controlling that marker.</li>
                                        <li><span class="icon-no"></span> An operative cannot perform this action while within control range of an enemy operative, or while it’s already carrying a marker.</li>
                                    </ul>
                                    <p><em>If the <b>Pick Up</b> Marker action can be performed on a marker, it will be specified elsewhere, such as in your mission pack.</em></p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 basic-rules">
                        <h3 id="place-marker-action" class="rules-title mt-3">Place Marker</h3>
                        <div class="crit-op border border-0" data-type="action">
                            <div class="middle">
                                <div class="header">
                                    <div class="name-action">Place Marker</div>
                                    <div class="ap-box">1AP</div>
                                </div>
                                <div class="content">
                                    <ul>
                                        <li><span class="icon-yes"></span> Place a marker the active operative is carrying within its control range.</li>
                                        <li><span class="icon-yes"></span> If an operative carrying a marker is incapacitated (see damage on pg 47), it must perform this action before being removed from the killzone, but does so for 0AP. This takes precedence over all rules that prevent it from doing so.</li>
                                        <li><span class="icon-no"></span> An operative cannot perform this action during the same activation in which it already performed the <b>Pick Up Marker</b> action (unless incapacitated).</li>
                                    </ul>
                                    <p><em>Similarly, if there is any marker carried by the operative, it will be specified elsewhere.</em></p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 basic-rules">
                        <h3 id="shoot-action" class="rules-title mt-3">Shoot</h3>
                        <div class="crit-op border border-0" data-type="action">
                            <div class="middle">
                                <div class="header">
                                    <div class="name-action">Shoot</div>
                                    <div class="ap-box">1AP</div>
                                </div>
                                <div class="content">
                                    <ul>
                                        <li><span class="icon-yes"></span> Shoot with the active operative by following the sequence below. The active operative’s player is the attacker. The selected enemy operative’s player is the defender.</li>
                                        <li><span class="icon-no"></span> An operative cannot perform this action while it has a Conceal order, or while within control range of an enemy operative.</li>
                                    </ul>
                                    <p><em>To no one’s surprise, Kill Team can be a very lethal game, so if you frequently lose operatives to enemy shooting, consider playing more defensively, placing your operatives in cover and using a Conceal order.</em></p>
                                </div>
                                <div class="rules-steps">
                                    <div class="victory-points">
                                        <div class="sub-header">1. Select Weapon</div>
                                        The attacker selects one ranged weapon (<i class="icon-shoot"></i>) to use that their operative has and collects their attack dice — a number of D6 equal to the weapon’s Atk stat.
                                    </div>
                                    <div class="victory-points">
                                        <div class="sub-header">2. Select Valid Target</div>
                                        <p>The attacker selects an enemy operative that’s a valid target and has no friendly operatives within its control range.</p>
                                        <p>If the intended target has an Engage order, it’s a valid target if it’s visible to the active operative.</p>
                                        <p>If the intended target has a Conceal order, it’s a valid target if it’s visible to the active operative and not in cover.</p>
                                        <p>An operative is visible if the active operative can see it. An operative is in cover if there’s intervening terrain within its control range. However, it cannot be in cover while within 2” of the active operative.</p>
                                        <p>An operative cannot be in cover from and obscured by the same terrain feature. If it would be, the defender must select one of them (cover or obscured) for that sequence when their operative is selected as the valid target.</p>
                                        <p><em>In some very rare cases, you will be both the attacker and the defender, such as when resolving a shot against a friendly operative as a result of the Blast rule. When this occurs, you roll both the attack and defense dice (not your opponent).</em></p>
                                    </div>
                                    <div class="victory-points">
                                        <div class="sub-header">3. Roll Attack Dice</div>
                                        <p>The attacker rolls their attack dice. Each result that equals or beats the weapon’s Hit stat is a success and is retained. Each result that doesn’t is a fail and is discarded. Each result of 6 is always a critical success. Each other success is a normal success. Each result of 1 is always a fail.</p>
                                        <p>If the target operative is obscured:</p>
                                        <ul>
                                            <li>The attacker must discard one success of their choice instead of retaining it.</li>
                                            <li>All the attacker’s critical successes are retained as normal successes and cannot be changed to critical successes (this takes precedence over all other rules).</li>
                                        </ul>
                                        <p>An operative is obscured if there’s intervening Heavy terrain. However, it cannot be obscured by intervening Heavy terrain that’s within 1” of either operative.</p>
                                        <p><em>Obscuration makes it less effective to shoot at an enemy operative if there are large obstructions in the way. However, it is ignored when operatives are in such obstructions; imagine them peeking around corners or windows.</em></p>
                                    </div>
                                    <div class="victory-points">
                                        <div class="sub-header">4. Roll Defence Dice</div>
                                        <p>The defender collects three defence dice. If the target operative is in cover, they can retain one normal success without rolling it – this is known as a cover save. They roll the remainder.</p>
                                        <p>Each result that equals or beats the target’s Save stat is a success and is retained. Each result that doesn’t is a fail and is discarded. Each result of 6 is always a critical success. Each other success is a normal success. Each result of 1 is always a fail.</p>
                                        <p><em>Remember, being in cover in this step usually applies to operatives with an Engage order, as a Conceal order would have prevented them from being a valid target before.</em></p>
                                    </div>
                                    <div class="victory-points">
                                        <div class="sub-header">5. Resolve Defence Dice</div>
                                        <p>The defender allocates all their successful defence dice to block successful attack dice.</p>
                                        <ul>
                                            <li>A normal success can block a normal success.</li>
                                            <li>Two normal successes can block a critical success.</li>
                                            <li>A critical success can block a normal success or a critical success.</li>
                                        </ul>
                                    </div>
                                    <div class="victory-points">
                                        <div class="sub-header">6. Resolve Attack Dice</div>
                                        <p>All successful unblocked attack dice inflict damage on the target operative.</p>
                                        <ul>
                                            <li>A normal success inflicts damage equal to the weapon’s Normal Dmg stat.</li>
                                            <li>A critical success inflicts damage equal to the weapon’s Critical Dmg stat.</li>
                                        </ul>
                                        <p>Any operatives that were incapacitated (see damage on pg 47) are removed after the active operative has finished the action.</p>
                                        <p><em>Some weapons fire multiple times in the same action, like those with the Area and Torrent weapon rules (pg. 111). Therefore, operatives do not withdraw until the entire action is resolved.</em></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 basic-rules">
                        <h3 id="fight-action" class="rules-title mt-3">Fight</h3>
                        <div class="crit-op border border-0" data-type="action">
                            <div class="middle">
                                <div class="header">
                                    <div class="name-action">Fight</div>
                                    <div class="ap-box">1AP</div>
                                </div>
                                <div class="content">
                                    <ul>
                                        <li><span class="icon-yes"></span> Fight with the active operative by following the sequence below. The active operative’s player is the attacker. The selected enemy operative’s player is the defender.</li>
                                        <li><span class="icon-no"></span> An operative cannot perform this action unless an enemy operative is within its control range.</li>
                                    </ul>
                                    <p><em>Unlike shooting, combat is a brutal back-and-forth. Be careful when choosing whom you fight, as they will fight back.</em></p>
                                </div>
                                <div class="rules-steps">
                                    <div class="victory-points">
                                        <div class="sub-header">1. Select Enemy Operative</div>
                                        <p>The attacker selects an enemy operative within the active operative’s control range to fight against. That enemy operative will retaliate in this action.</p>
                                        <p><em>The difference between a fighting operative and a retaliating one is important. The fighting operative is the active operative, while the retaliating operative is the chosen enemy operative.</em></p>
                                    </div>
                                    <div class="victory-points">
                                        <div class="sub-header">2. Select Weapons</div>
                                        <p>Both players select one melee weapon (<i class="icon-attack"></i>) to use that their operative has and collect their attack dice — a number of D6 equal to the weapon’s Atk stat.</p>
                                        <p><em>If a rule indicates that an operative cannot retaliate, you can still fight against them, but no attack dice can be gathered or resolved for them.</em></p>
                                    </div>
                                    <div class="victory-points">
                                        <div class="sub-header">3. Roll Attack Dice</div>
                                        <p>Both players roll their attack dice simultaneously. Each result that equals or beats their selected weapon’s Hit stat is a success and is retained. Each result that doesn’t is a fail and is discarded. Each result of 6 is always a critical success. Each other success is a normal success. Each result of 1 is always a fail.</p>
                                        <p>While a friendly operative is assisted by other friendly operatives, improve the Hit stat of its melee weapons by 1 for each doing so. For a friendly operative to assist them, it must be within control range of the enemy operative in that fight and not within control range of another enemy operative.</p>
                                        <p><em>Having multiple friendly operatives in the control range of an enemy operative does not allow them to fight all at once, but having assistance makes it more likely to succeed on attack dice.</em></p>
                                    </div>
                                    <div class="victory-points">
                                        <div class="sub-header">4. Resolve Attack Dice</div>
                                        <p>Starting with the attacker, the players alternate resolving one of their successful unblocked attack dice. The players repeat this process until one player has resolved all their dice (in which case their opponent resolves all their remaining dice), or one operative in that fight is incapacitated (see damage on pg 47). When a player resolves a dice, they must strike or block with it.</p>
                                        <p><em>Striking directly inflicts damage, making it an effective way to harm enemies.</em></p>
                                        <p>If they strike, inflict damage on the enemy operative, then discard that dice.</p>
                                        <ul>
                                            <li>A normal success inflicts damage equal to the weapon’s Normal Dmg stat.</li>
                                            <li>A critical success inflicts damage equal to the weapon’s Critical Dmg stat.</li>
                                        </ul>
                                        <p><em>Blocking doesn’t stop a strike that’s already happening; it stops a success that is still unresolved.</em></p>
                                        <p>If they block, they can allocate that dice to block one of their opponent’s unresolved successes.</p>
                                        <ul>
                                            <li>A normal success can block a normal success.</li>
                                            <li>A critical success can block a normal success or a critical success.</li>
                                        </ul>
                                        <p><em>You can still block even if your opponent has no unresolved successes left. This is useful if you don’t want to incapacitate the enemy operative yet.</em></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 basic-rules">
                        <h3 id="counteract-action" class="rules-title mt-3">Counteract</h3>
                        <div class="crit-op border border-0" data-type="action">
                            <div class="middle">
                                <div class="header">
                                    <div class="name-action">Counteract</div>
                                    <div class="ap-box">0AP</div>
                                </div>
                                <div class="content">
                                    <p>When you would activate a ready friendly operative, if all your operatives are expended but your opponent still has ready operatives, you can select an expended friendly operative with an Engage order to perform a 1AP action for free <span class="text-info-emphasis">(Excluding Guard)</span>. Each operative can only counteract once per turning point, and cannot move more than 2"<span class="text-info-emphasis">, or must be set up wholly within 2" if it’s removed and set up again, </span> while counteracting (this is not a change to its Move stat, and takes precedence over all other rules). Counteracting is optional, so you can choose not to. In either case, activation alternates back to your opponent afterwards.</p>
                                    <p><em>Counteracting isn’t an activation, it’s instead of activating. This difference is important; for instance, it means action restrictions won’t apply.</em></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`
            }
        ],
        weapons: [
            {
                title: 'Weapon Rules',
                content: `
                <div id="section-weapons" class="row basic-rules">
                    <div class="section">Weapon Rules</div>
                    <div class="col-12 intro">
                        <p>Weapon rules apply whenever a friendly operative uses a weapon that has them. Common weapon rules can be found below, and you may find rare weapon rules in your kill team’s rules. Weapons gain no benefit from having the same weapon rule more than once, unless the weapon rule has an x, in which case select which x to use. If a friendly operative is using a weapon that has multiple weapon rules that would take effect at the same time, you can choose the order they take effect.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-0" class="rules-title mt-3">Accurate X</h3>
                        <p class="intro">You can retain up to x attack dice as normal successes without rolling them. If a weapon has more than one instance of Accurate x, you can treat it as one instance of Accurate 2 instead (this takes precedence over x rules above).</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-1" class="rules-title mt-3">Balanced</h3>
                        <p class="intro">You can re-roll one of your attack dice.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-2" class="rules-title mt-3">Blast X</h3>
                        <p class="intro">The target you select is the primary target. After shooting the primary target, shoot with this weapon against each secondary target in an order of your choice (roll each sequence separately). Secondary targets are other operatives visible to and within x of the primary target, e.g., Blast 2” (they are all valid targets, regardless of a Conceal order). Secondary targets are in cover and obscured if the primary target was.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-3" class="rules-title mt-3">Brutal</h3>
                        <p class="intro">Your opponent can only block with critical successes.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-4" class="rules-title mt-3">Ceaseless</h3>
                        <p class="intro">You can re-roll any of your attack dice results of one result (e.g., results of 2).</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-5" class="rules-title mt-3">Devastating X</h3>
                        <p class="intro">Each retained critical success immediately inflicts x damage on the operative this weapon is being used against, e.g., Devastating 3. If the rule starts with a distance (e.g., 1” Devastating x), inflict x damage on that operative and each other operative visible to and within that distance of it. Note that success isn’t discarded after doing so—it can still be resolved later in the sequence.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-6" class="rules-title mt-3">Heavy</h3>
                        <p class="intro">An operative cannot use this weapon in an activation <span class="text-info-emphasis">or counteraction</span> in which it moved, and it cannot move in an activation <span class="text-info-emphasis">or counteraction</span> in which it used this weapon. If the rule is Heavy (x only), where x is a move action, only that move is allowed, e.g., Heavy (Dash only). This weapon rule has no effect on preventing the Guard action.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-7" class="rules-title mt-3">Hot</h3>
                        <p class="intro">After an operative uses this weapon, roll one D6. If the result is less than the weapon’s Hit stat, inflict damage on that operative equal to the result multiplied by two. If it’s used multiple times in one action (e.g., Blast), still only roll one D6.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-8" class="rules-title mt-3">Lethal X+</h3>
                        <p class="intro">Your successes equal to or greater than x are critical successes, e.g., Lethal 5+.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-9" class="rules-title mt-3">Limited X</h3>
                        <p class="intro">After an operative uses this weapon a number of times in the battle equal to x, they no longer have it. If it’s used multiple times in one action (e.g., Blast), treat this as one use.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-10" class="rules-title mt-3">Piercing X</h3>
                        <p class="intro">The defender collects x less defence dice, e.g., Piercing 1. If the rule is Piercing Crits x, this only comes into effect if you retain any critical successes.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-11" class="rules-title mt-3">Punishing</h3>
                        <p class="intro">If you retain any critical successes, you can retain one of your fails as a normal success instead of discarding it.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-12" class="rules-title mt-3">Range X</h3>
                        <p class="intro">Only operatives within x of the active operative can be valid targets, e.g., Range 9”</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-13" class="rules-title mt-3">Relentless</h3>
                        <p class="intro">You can re-roll any of your attack dice.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-14" class="rules-title mt-3">Rending</h3>
                        <p class="intro">If you retain any critical successes, you can retain one of your normal successes as a critical success instead.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-15" class="rules-title mt-3">Saturate</h3>
                        <p class="intro">The defender cannot retain cover saves.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-16" class="rules-title mt-3">Seek</h3>
                        <p class="intro">When selecting a valid target, operatives cannot use terrain for cover. If the rule is Seek Light, operatives cannot use Light terrain for cover. Whilst this can allow such operatives to be targeted (assuming they’re visible), it doesn’t remove their cover save (if any).</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-17" class="rules-title mt-3">Severe</h3>
                        <p class="intro">If you don’t retain any critical successes, you can change one of your normal successes to a critical success. <span class="text-warning-emphasis">The Devastating and Piercing Crits weapon rules still take effect, but Punishing and Rending don’t.</span></p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-18" class="rules-title mt-3">Shock</h3>
                        <p class="intro">The first time you strike with a critical success in each sequence, also discard one of your opponent’s unresolved normal successes (or a critical success if there are none).</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-19" class="rules-title mt-3">Silent</h3>
                        <p class="intro">An operative can perform the Shoot action with this weapon while it has a Conceal order.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-20" class="rules-title mt-3">Stun</h3>
                        <p class="intro">If you retain any critical successes, subtract 1 from the APL stat of the operative this weapon is being used against until the end of its next activation.</p>
                    </div>
                    <div class="col-12 rules-weapon">
                        <h3 id="weapon-21" class="rules-title mt-3">Torrent X</h3>
                        <p class="intro">Select a valid target as normal as the primary target, then select any number of other valid targets within x of the first valid target as secondary targets, e.g., Torrent 2”. Shoot with this weapon against all of them in an order of your choice (roll each sequence separately).</p>
                    </div>
                </div>`
            }
        ],
        terrain: [
            {
                title: 'Terrain And Movement',
                content: `
                <div id="section-movement" class="row basic-rules">
                    <div class="section">Terrain And Movement</div>
                    <div class="col-12 intro">
                        <p>Operatives cannot move through terrain — they must move around, climb over or drop/jump off it.</p>
                        <p><em>Agents must end a move in a location where they can be placed; they cannot end mid-climb, jump, or drop. If that is not possible, they cannot begin the move.</em></p>
                    </div>
                    <div class="col-12 movement-rule">
                        <h3 id="movement-title-2" class="rules-title mt-3">Climbing</h3>
                        <p class="intro">An operative must be within 1” horizontally and 3” vertically of terrain that’s visible to them to climb it. Each climb is treated as a minimum of 2” vertically (e.g. a 1” distance is treated as 2”).</p>
                    </div>
                    <div class="col-12 movement-rule">
                        <h3 id="movement-title-3" class="rules-title mt-3">Dropping</h3>
                        <p class="intro">Operatives drop down when they move off terrain or after they’ve jumped. Ignore 2” of vertical distance that they drop during each action. This means a vertical drop of 2” or less is ignored. If they drop multiple times during an action, only 2” total is ignored, not 2” from each drop.</p>
                    </div>
                    <div class="col-12 movement-rule">
                        <h3 id="movement-title-4" class="rules-title mt-3">Jumping</h3>
                        <p class="intro">Operatives can jump from <span class="text-warning-emphasis">Vantage terrain higher than 2” from the killzone floor</span> when they move off it. You can move them up to 4” horizontally from the edge when they jump, done like any other move except in one straight-line increment. The operative must then drop or climb from there. <span class="text-warning-emphasis">When jumping from a terrain feature, if there is a rampart at the edge you would jump from, you must climb it first before doing so, but still jump from the level of the Vantage terrain.</span> When jumping to a terrain feature, you can ignore its height difference of 1” or less, including its rampart (if any). <span class="text-decoration-line-through text-warning-emphasis">However, when jumping from a terrain feature, if it has a rampart, you must climb it first.</span></p>
                        <p><em>Jumping means agents can move across gaps up to 4" wide and over things that are below them.</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/jumping-1.png" class="figure-img img-fluid rounded"><p>The operative moves up 4” until it’s above the highest point it must climb over. It moves across 2” until its base is fully past the rampart, then drops down for 0” (as the drop is less than 2”).</p><p><em>Remember that increments are rounded up, so if the operative moves 3.5”, this is treated as 4”</em></p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/jumping-2.png" class="figure-img img-fluid rounded"><p>The operative moves across 2” until it’s fully off the ledge, then drops down for 2” (a 4” distance, but the first 2” is ignored). The operative could also jump off the terrain, moving 4” from one edge before it drops down.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/jumping-3.png" class="figure-img img-fluid rounded"><p>The operative moves up for 2” (a 1” distance, but treated as the minimum 2”) until it’s above the highest point it must climb over. It moves across 3” until its base is fully past the terrain feature, then drops down for 0” (as the drop is less than 2”).</p>
                                </figure>
                            </div>
                        </div>
                    </div>
                </div>`
            },
            {
                title: 'Terrain Rules',
                content: `
                <div id="section-terrain" class="row basic-rules">
                    <div class="section">Terrain Rules</div>
                    <div class="col-12 intro">
                        <p>A terrain feature is composed of different parts, each of which is a type of terrain (one part can be more than one type). If you are using a terrain feature from a specific killzone, the type of each part of that terrain feature will be specified. If you are using a terrain feature from a killzone of your own creation, you must specify the type of each part of that terrain feature before the battle. The most common types of terrain are below, but some killzones have their own types.</p>
                    </div>
                    <div class="col-12 terrain-rule">
                        <h3 id="terrain-title-2" class="rules-title mt-3">Heavy</h3>
                        <p class="intro">Larger terrain is Heavy. It can obscure operatives.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/terrain-heavy-1.png" class="figure-img img-fluid rounded" alt="Heavy terrain"><em>It’s good to have a mixture of Light and Heavy terrain in your killzone, as some other rules interact with each type differently.</em></figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 terrain-rule">
                        <h3 id="terrain-title-3" class="rules-title mt-3">Light</h3>
                        <p class="intro">Smaller terrain is Light. It doesn’t have any additional rules, but other rules interact with it differently (e.g., Vantage terrain <a href="#" class="goToSection" data-target="#principles-title-5">here</a>).</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/terrain-light-1.png" class="figure-img img-fluid rounded" alt="Light terrain">Light terrain.</figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/terrain-light-2.png" class="figure-img img-fluid rounded" alt="Light terrain">Light terrain.</figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 terrain-rule">
                        <h3 id="terrain-title-4" class="rules-title mt-3">Blocking</h3>
                        <p class="intro">Blocking terrain is usually attributed to gaps between or underneath a terrain feature. Visibility cannot be drawn through such gaps, and for the purposes of cover and obscured, the gaps are intervening like the terrain around it.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/terrain-blocking-1.png" class="figure-img img-fluid rounded" alt="Blocking terrain">The gap under this pipe is blocking terrain.<p><em>Technically, Blocking terrain isn’t actually physical terrain, but rather the gaps operatives shouldn’t be able to see through. Blocking terrain is rare, but it exists for the necessary instances.</em></p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/terrain-blocking-2.png" class="figure-img img-fluid rounded" alt="Blocking terrain">The door’s viewpoint or the broken vent is blocking terrain.</figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 terrain-rule">
                        <h3 id="terrain-title-5" class="rules-title mt-3">Vantage</h3>
                        <p class="intro">Vantage terrain is the upper levels of the killzone—areas operatives can be placed upon above the game board. If terrain is not Vantage terrain, then operatives can move over it, but they cannot finish a move or be set up on it. Vantage terrain is also Light terrain. Vantage terrain has the following main features.</p>
                        <ul>
                            <li>Firstly, whenever an operative on Vantage terrain is shooting an operative that has an Engage order, its ranged weapon has the <a href="#" class="goToTabAndSection" data-tab="weapons-tab" data-target="#weapon-6">Accurate 1</a> weapon rule if the target operative is at least 2" lower than it, or Accurate 2 if the target operative is at least 4" lower than it.</li>
                            <li>Secondly, whenever you are selecting a valid target for an operative on Vantage terrain, operatives at least 2" lower than that operative with a Conceal order cannot use Light terrain for cover. Whilst this can allow such operatives to be targeted (assuming they’re visible), it doesn’t remove their cover save, and the defender can retain it as a critical success instead, or retain one additional cover save.</li>
                            <li>Thirdly, for the purposes of obscured, ignore Heavy terrain connected to Vantage terrain the active operative or the intended target is on.</li>
                        </ul>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/terrain-vantage-1.png" class="figure-img img-fluid rounded" alt="Vantage terrain"><em>
                                        <p>As Vantage terrain is also Light, an operative on Vantage terrain will often be in cover from operatives lower than them — imagine them crouching down to gain a cover save or avoid being a valid target.</p>
                                        <p>An operative on Vantage terrain can target an operative with a Conceal order that’s 2” lower than them and only in cover from Light terrain.</p>
                                        <p>If an operative is obstructed from moving across Vantage terrain by enemy operatives or other terrain features, it can move around these obstructions (without dropping off) so long as part of its base is always on the Vantage terrain.</p>
                                    </em></figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/terrain-vantage-2.png" class="figure-img img-fluid rounded" alt="Vantage terrain">Operative B has a Conceal order and is in cover from Light terrain, but since operative A is on Vantage terrain and at least 2” higher, operative B is a valid target.</figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 terrain-rule">
                        <h3 id="terrain-title-6" class="rules-title mt-3">Accessible</h3>
                        <p class="intro">Operatives can move through Accessible terrain (this takes precedence over <a href="#" class="goToTabAndSection" data-tab="principles-tab" data-target="#principles-title-1">Bases</a>, and <a href="#" class="goToTabAndSection" data-tab="terrain-tab" data-target="#section-movement">Terrain and Movement</a>), but it counts as an additional 1" to do so. Only the centre of an operative’s base needs to move through Accessible terrain, so base sizes are irrelevant.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/terrain-accessible-1.png" class="figure-img img-fluid rounded" alt="Accessible terrain">The door is accessible terrain.</figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 terrain-rule">
                        <h3 id="terrain-title-7" class="rules-title mt-3">Insignificant</h3>
                        <p class="intro">Insignificant terrain is usually very small. For the purposes of climbing and dropping, ignore it.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/terrain-insignificant-1.png" class="figure-img img-fluid rounded">Small piles of rubble are insignificant terrain.<p><em>An operative can move over and across Insignificant terrain without going up and down.</em></p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 terrain-rule">
                        <h3 id="terrain-title-8" class="rules-title mt-3">Exposed</h3>
                        <p class="intro">Exposed terrain is usually very small, or terrain with large gaps that operatives shouldn’t be able to take cover behind.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/terrain-exposed-1.png" class="figure-img img-fluid rounded" alt="Exposed terrain">This ladder and these hanging chains are exposed terrain.<p><em>It’s particularly important to identify Insignificant and Exposed terrain before the battle, to prevent misunderstandings later on.</em></p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 terrain-rule">
                        <h3 id="terrain-title-9" class="rules-title mt-3"><span class="text-warning-emphasis">Ceiling</span></h3>
                        <p class="intro"><span class="text-warning-emphasis">Operatives with a round base of 50mm or less, or an oval base of 60x35mm, can move underneath Ceiling terrain regardless of the operative’s height (this takes precedence over Terrain and Movement on pg 56). The operative must still finish the action in a location it can be placed.</span></p>
                    </div>
                </div>`
            },
            {
                title: 'Gallowdark',
                content: `
                <div id="section-gallowdark" class="row basic-rules">
                    <div class="section">Gallowdark</div>
                    <div class="col-12 intro">
                        <p>Killzone: Gallowdark uses a 606mm x 703mm game board with a 6x7 grid system for setting up. It has 4x short walls with hatchway and pillars and 2x each other terrain feature specified on page 109. It also has 8x left and 8x right pillars, and 30x pillar caps to complete terrain configuration. Note that some mission maps use less than this.</p>
                    </div>
                    <div class="col-12 gallowdark-rule">
                        <h3 id="gallowdark-title-2" class="rules-title mt-3">Gallowdark Wall</h3>
                        <p class="intro">A Gallowdark wall terrain feature is Heavy and Wall terrain. Some walls include a hatchway, which is explained separately on page 69.</p>
                        <p><b>Wall terrain:</b></p>
                        <ul>
                            <li>Operatives cannot move over or through Wall terrain (this takes precedence over all other rules).</li>
                            <li>Visibility cannot be determined over or through Wall terrain.</li>
                            <li>Other than to areas of the killzone (centre of the killzone, drop zones, etc.), distances cannot be measured over or through Wall terrain; they must be measured around it using the shorresources possible route.</li>
                            <li>For the purposes of cover and obscured, only the corners and ends of Wall terrain can intervene, unless the active operative has passed it (see examples on pages 67-68).</li>
                        </ul>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/walls-example-1.png" class="figure-img img-fluid rounded"><p>Operative A would usually be within 3” of operative B, but as distances cannot be measured over or through Wall terrain, it must be measured around the Gallowdark wall. This would make operative A more than 3” from operative B.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/walls-example-2.png" class="figure-img img-fluid rounded"><p>Operative B is not in cover as a corner or end of the wall is not intervening. Note that minor parts of the wall that protrude do not make a corner or end alone; it must be the main structure of the wall that turns a corner or ends, as shown in the following diagrams.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/walls-example-3.png" class="figure-img img-fluid rounded"><p>A corner of the wall is intervening, therefore operative B is in cover.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/walls-example-4.png" class="figure-img img-fluid rounded"><p>Operative A has passed the corner of the wall, therefore it’s not intervening and operative B is not in cover. Note that if operative A was wholly on the left side of the dotted black line, the wall would be intervening and operative B would be in cover.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/walls-example-5.png" class="figure-img img-fluid rounded"><p>An end of the wall is intervening, therefore operative B is in cover.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/walls-example-6.png" class="figure-img img-fluid rounded"><p>As the hatchway is open, an end of the wall is intervening. It’s more than 1” from both operatives, therefore operative B is obscured.</p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gallowdark-rule">
                        <h3 id="gallowdark-title-3" class="rules-title mt-3">Hatchway</h3>
                        <p class="intro">A hatchway has two statuses: closed and open. It has two parts — an access point and a hatch — and their terrain types depend upon the hatchway’s status. Operatives can perform the <b>Operate Hatch</b> mission action to change its status. Hatchways begin the battle closed.</p>
                        <p><em>As an open hatchway’s access point is Exposed terrain, the walls either side of it must be used for cover and obscuring instead of the access point.</em></p>
                        <div class="tacop">
                            <div class="header">
                                <div>Operate Hatch</div>
                                <div class="ap-box">1APL</div>
                            </div>
                            <div class="content">
                                <ul>
                                    <li><span class="icon icon-yes"></span>Open or close a hatchway that’s access point is within the operative’s control range.</li>
                                    <li><span class="icon icon-yes"></span>An operative can perform this action during a <b>Dash</b> or <b>Reposition</b> action, and any remaining move distance can be used after it does so.</li>
                                    <li><span class="icon icon-no"></span>An operative cannot perform this action while within control range of an enemy operative, or if that hatchway is open and its access point is within an enemy operative’s control range.</li>
                                </ul>
                            </div>
                        </div>
                        <p><em>Opening a hatchway can cause the operative to be within control range of an enemy operative, in which case its Dash or Reposition action would immediately end (unless it has rules that allow it to move within control range of an enemy operative).</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/walls-hatchway-1.png" class="figure-img img-fluid rounded">
                                    <div class="sub-header">Closed</div>
                                    While a hatchway is closed:
                                    <ul>
                                        <li>Its hatch must be fully shut.</li>
                                        <li>The access point and hatch are Heavy and Wall terrain.</li>
                                    </ul>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/walls-hatchway-2.png" class="figure-img img-fluid rounded">
                                    <div class="sub-header">Open</div>
                                    While a hatchway is open:
                                    <ul>
                                        <li>Its hatch must be fully open (it cannot be ajar).</li>
                                        <li>Its access point is Accessible, Insignificant and Exposed terrain.</li>
                                        <li>Its hatch is Heavy and Wall terrain, and the gap directly underneath it is Blocking terrain.</li>
                                    </ul>
                                    <p><em>If operatives would prevent the hatch from fully opening or closing, temporarily remove them from the killzone, open or close the hatch, then return the operatives as close as possible to their original location. If an operative is within an enemy operative’s control range before a hatch is opened, it must be returned there.</em></p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gallowdark-rule">
                        <h3 id="gallowdark-title-4" class="rules-title mt-3">Condensed Environment</h3>
                        <p class="intro">Weapons with the Blast, Torrent and/or x” Devastating (i.e. Devastating with a distance requirement) weapon rule also have the Lethal 5+ weapon rule (pg. 111).</p>
                    </div>
                    <div class="col-12 gallowdark-rule">
                        <h3 id="gallowdark-title-5" class="rules-title mt-3">On Guard</h3>
                        <p class="intro">Once during each enemy operative’s activation, after that enemy operative performs an action, you can interrupt that activation and select one friendly operative on guard to perform the <b>Fight</b> or <b>Shoot</b> action for free (including actions that are treated as such, e.g. <b>Hatchway Fight</b> see below).</p>
                        <p>That friendly operative can even perform the Shoot action while within control range of an enemy operative (this takes precedence over the normal Shoot action conditions). This is known as a point-blank shot and has the following additional rules while your operative is doing it:</p>
                        <ul>
                            <li>Target the enemy operative within your operative’s control range (even if it wouldn’t normally be a valid target).</li>
                            <li>Worsen the Hit stat of your operative’s weapons by 1.</li>
                            <li>Until the end of the interrupted enemy operative’s activation, your operative cannot retaliate.</li>
                        </ul>
                        <p><span class="text-warning-emphasis">If you do, that friendly operative cannot counteract during the turning point.</span></p>
                        <p><em>Determine the target as normal for these actions. This means you don’t have to target the operative you interrupted.</em></p>
                        <div class="tacop">
                            <div class="header">
                                <div>Guard</div>
                                <div class="ap-box">1APL</div>
                            </div>
                            <div class="content">
                                <ul>
                                    <li><span class="icon icon-yes"></span>The operative goes on guard (see below) until any of the following are true:
                                        <ul>
                                            <li>It performs any action, <span class="text-info-emphasis">moves or is set up</span>.</li>
                                            <li>An enemy operative ends an action within its control range and you don’t interrupt that activation (see below).</li>
                                            <li>Its order is changed.</li>
                                            <li>It’s the start of the next turning point.</li>
                                        </ul>
                                    </li>
                                    <li><span class="icon icon-no"></span>This action is treated as a <b>Shoot</b> action. An operative cannot perform this action while it has a Conceal order, or while it’s within control range of an enemy operative.</li>
                                </ul>
                            </div>
                        </div>
                        <p><em><b>Guard</b> is a powerful action that allows an operative to attack later, at the opportune moment. It can change the dynamic of the game, so try to avoid enemy operatives on guard, or consider how best to utilise it yourself. Use the token above to indicate any operatives that are on guard.</em></p>
                    </div>
                    <div class="col-12 gallowdark-rule">
                        <h3 id="gallowdark-title-6" class="rules-title mt-3">Hatchway Fight</h3>
                        <p class="intro"></p>
                        <div class="tacop">
                            <div class="header">
                                <div>Hatchway Fight</div>
                                <div class="ap-box">1APL</div>
                            </div>
                            <div class="content">
                                <ul>
                                    <li><span class="icon icon-yes"></span>Fight with the active operative (see fight sequence <a href="#" class="goToTabAndSection" data-tab="actions-tab" data-target="#fight-action">here</a>)</li>
                                    <li><span class="icon icon-yes"></span>In the Select Enemy Operative step, instead select an enemy operative within 2” of, and on the other side of, an open hatchway’s access point the active operative is touching. For the duration of that action, those operatives are treated as being within each other’s control range.</li>
                                    <li><span class="icon icon-no"></span>This action is treated as a <b>Fight</b> action. An operative cannot perform this action while within control range of an enemy operative, or if its base isn’t touching an open hatchway’s access point.</li>
                                </ul>
                            </div>
                        </div>
                        <p><em>This action allows an operative to fight across an open hatchway — useful if the enemy is obstructing it and preventing your operatives from moving through.</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/hatchwayfight-example-1.png" class="figure-img img-fluid rounded"><p>Operative A’s base is touching an open hatchway’s access point. It can perform the <b>Hatchway Fight</b> action to fight against either operative B or C.</p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gallowdark-rule">
                        <h3 id="gallowdark-title-7" class="rules-title mt-3">Key Reference</h3>
                        <p class="intro"></p>
                        <figure class="figure"><img src="./resources/game_rules_files/gallowdark-esceno.png" class="figure-img img-fluid rounded"></figure>
                    </div>
                </div>`
            },
            {
                title: 'Bheta-Decima',
                content: `
                <div id="section-betha" class="row basic-rules">
                    <div class="section">Bheta-Decima</div>
                    <div class="col-12 intro">
                        <p>Killzone: Bheta-Decima has 2x short gantries, 4x medium gantries, 2x long gantries and 1x thermometric condenser.</p>
                    </div>
                    <div class="col-12 betha-rule">
                        <h3 id="betha-title-2" class="rules-title mt-3">Gantry</h3>
                        <p class="intro"></p>
                        <ul>
                            <li>Gantry floors are Accessible and Vantage terrain.</li>
                            <li>Gantry pillars are Heavy terrain.</li>
                            <li>Gantry terrain features come in three sizes: long, medium, and short. When they are connected (i.e., their gantry floors are touching each other), they are treated as the same terrain.</li>
                        </ul>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/gantry-example-1.png" class="figure-img img-fluid rounded"></figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 betha-rule">
                        <h3 id="betha-title-3" class="rules-title mt-3">Thermometric Condenser</h3>
                        <p class="intro"></p>
                        <ul>
                            <li>The roof is Accessible and Vantage terrain.</li>
                            <li>The inner-ledge of the roof is Exposed and Insignificant terrain: ignore the slight difference in height between the outer and inner area of the roof.</li>
                            <li>The battlements on the roof are Light terrain.</li>
                            <li>All other parts of it are Heavy terrain.</li>
                        </ul>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/condenser-example-1.png" class="figure-img img-fluid rounded"></figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 betha-rule">
                        <h3 id="betha-title-4" class="rules-title mt-3">Hazardous Areas</h3>
                        <p class="intro">Killzone: Bheta-Decima has the following additional rules that use hazardous areas marked on the game board.</p>
                    </div>
                    <div class="col-12 betha-rule">
                        <h3 id="betha-title-5" class="rules-title mt-3">Restricted Movement</h3>
                        <p class="intro">No part of an operative’s base can be touching a hazardous area.</p>
                        <p><em>Lurking predators stop operatives from venturing too close to the ocean, while strong currents and toxic water prevent them from entering it.</em></p>
                    </div>
                    <div class="col-12 betha-rule">
                        <h3 id="betha-title-6" class="rules-title mt-3">Restricted Targeting</h3>
                        <p class="intro">When selecting a valid target for an operative on the killzone floor, an intended target on the killzone floor is not a valid target if 4” of hazardous area is between them.</p>
                        <p>When selecting a valid target for an operative on Vantage terrain, an intended target on the killzone floor is not a valid target if the footprint of a gantry is between them. The same is also true in reverse (an operative on the killzone floor to an intended target on Vantage terrain). However, in both cases, ignore the footprint of gantry terrain features the operative or the intended target is on or in.</p>
                        <p><em>Relentless waves, sea mist, and industrial smog make it harder for operatives to see targets over the ocean’s surface.</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/targeting-example-1.png" class="figure-img img-fluid rounded"><p>In both cases, use targeting lines to determine if a hazardous area or the footprint of a gantry is between them.</p><p><em>Restricted targeting only matters if one or more of the operatives in question are on the killzone floor; if they are both on Vantage terrain, it has no effect.</em></p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/targeting-example-2.png" class="figure-img img-fluid rounded"><p>A gantry’s footprint is the gantry itself, plus the area underneath it.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/targeting-example-3.png" class="figure-img img-fluid rounded"><p>4” of hazardous area is between operatives A and B, therefore operative B is not a valid target (and neither would operative A be in reverse).</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/targeting-example-4.png" class="figure-img img-fluid rounded"><p>The footprint of a gantry is between operatives A and B, therefore operative B is not a valid target (and neither would operative A be in reverse). Note that the left gantry is ignored when determining this, as operative A is on it.</p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 betha-rule">
                        <h3 id="betha-title-7" class="rules-title mt-3">Equipment</h3>
                        <p class="intro">Equipment can be set up on Vantage terrain, on the killzone floor <span class="text-info-emphasis">and within 
2" of Accessible terrain</span> (this takes precedence over the 
usual restrictions).</p>
                    </div>
                </div>`
            },
            {
                title: 'Volkus',
                content: `
                <div id="section-volkus" class="row basic-rules">
                    <div class="section">Volkus</div>
                    <div class="col-12 intro">
                        <p>Killzone: Volkus has 2x strongholds, 2x large ruins, 2x small ruins, 2x heavy rubble, and 3x light rubble.</p>
                    </div>
                    <div class="col-12 volkus-rule">
                        <h3 id="volkus-title-2" class="rules-title mt-3">Stronghold</h3>
                        <p class="intro"></p>
                        <ul>
                            <li><b>A</b> The upper level(s) of a stronghold terrain feature is <span class="text-warning-emphasis">Ceiling and</span> Vantage terrain.</li>
                            <li><b>B</b> The door is Accessible and Heavy terrain.</li>
                            <li><b>C</b> The fire steps are Vantage, Insignificant, and Exposed terrain.</li>
                            <li><b>D</b> The broken vent is Blocking terrain.</li>
                            <li><span class="text-info-emphasis"><b>E</b> The three barrel containers on Stronghold A are Blocking and Heavy terrain.</span></li>
                            <li><span class="text-info-emphasis"><b>F</b> The small broken ramparts on the edge of the Vantage terrain of Stronghold A are Insignificant and Exposed terrain and Ceiling.</span></li>
                            <li><span class="text-info-emphasis"><b>G</b> The gap on the lower Vantage terrain of Stronghold B is Accessible terrain.</span></li>
                            <li><span class="text-info-emphasis"><b>H</b> You cannot have more than one friendly operative on the highest upper level of Stronghold B at once, and that operative must be placed on one side or the other of that level, it cannot be placed in the middle (this means an enemy operative cannot be prevented from moving onto or being set up on the other side). If an operative’s base is too big to be placed there, it must move (or be set up) on as far as possible (otherwise it cannot complete that move), then place it to one side instead and treat it as being there. Hold it as far on that level as possible when it matters for checking other rules (e.g. control range, visibility, distance to other operatives, etc.). This takes precedence over the rules for bases and being in a location it can be placed.</span></li>
                            <li>All other parts of it are Heavy terrain.</li>
                            <li>For the purposes of control range, ignore the door and parts of this terrain feature less than 2” high when determining visibility.</li>
                        </ul>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/stronghold-example-1.png" class="figure-img img-fluid rounded"></figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/stronghold-example-2.png" class="figure-img img-fluid rounded"></figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 volkus-rule">
                        <h3 id="volkus-title-3" class="rules-title mt-3">Large Ruin</h3>
                        <p class="intro"></p>
                        <ul>
                            <li><strong>A</strong> The upper level of a large ruin terrain feature is <span class="text-warning-emphasis">Ceiling and</span> Vantage terrain. For the purposes of intervening and targeting lines, treat this level as the same height as the first upper level of a stronghold terrain feature.</li>
                            <li><strong>B</strong> The upper rampart is Light terrain.</li>
                            <li><strong>C</strong> The door is Accessible and Heavy terrain.</li>
                            <li><strong>D</strong> The door’s viewpoint is Blocking terrain.</li>
                            <li><strong>E</strong> Unbroken windows are Barred and Heavy terrain.<p><strong>Barred terrain:</strong> Visibility cannot be drawn through this terrain unless the operative or what they’re trying to see is horizontally within 1” of it.</p>
                            </li>
                            <li>All other parts of it are Heavy terrain.</li>
                        </ul>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/largeruin-example-1.png" class="figure-img img-fluid rounded"></figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 volkus-rule">
                        <h3 id="volkus-title-4" class="rules-title mt-3">Small Ruin</h3>
                        <p class="intro">This is Heavy terrain.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/smallruin-example-1.png" class="figure-img img-fluid rounded"></figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 volkus-rule">
                        <h3 id="volkus-title-5" class="rules-title mt-3">Heavy Rubble</h3>
                        <p class="intro">This is Heavy terrain.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/heavyrubble-example-1.png" class="figure-img img-fluid rounded"></figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 volkus-rule">
                        <h3 id="volkus-title-6" class="rules-title mt-3">Light Rubble</h3>
                        <p class="intro">This is Light terrain.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/lightrubble-example-1.png" class="figure-img img-fluid rounded"></figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 volkus-rule">
                        <h3 id="volkus-title-7" class="rules-title mt-3">Cityfight</h3>
                        <p class="intro">Killzone: Volkus has the following additional rules.</p>
                    </div>
                    <div class="col-12 volkus-rule">
                        <h3 id="volkus-title-8" class="rules-title mt-3">Condensed Stronghold</h3>
                        <p class="intro">Whenever an operative is shooting with a weapon that has the Blast, Torrent and/or x” Devastating (i.e., Devastating with a distance requirement) weapon rule, it also has the Lethal 5+ weapon rule (pg. 111) if the target is wholly within a stronghold terrain feature and on the killzone floor <span class="text-info-emphasis">or a fire step</span>.</p>
                        <p><em>The Condensed Stronghold rule always relates to the target’s location, so if the primary target is wholly within a stronghold, but the secondary target isn’t, then this rule doesn’t apply to that secondary target.</em></p>
                    </div>
                    <div class="col-12 volkus-rule">
                        <h3 id="volkus-title-9" class="rules-title mt-3">Garrisoned Stronghold</h3>
                        <p class="intro">When an operative wholly within a stronghold terrain feature is retaliating against an operative that isn’t, the defender resolves first (this takes precedence over the normal fight resolution order).</p>
                    </div>
                    <div class="col-12 volkus-rule">
                        <h3 id="volkus-title-10" class="rules-title mt-3">Door Fight</h3>
                        <p class="intro"></p>
                        <div class="tacop">
                            <div class="header">
                                <div>Door Fight</div>
                                <div class="ap-box">1APL</div>
                            </div>
                            <div class="content">
                                <ul>
                                    <li><span class="icon icon-yes"></span>Fight with the active operative (see fight sequence on page 44).</li>
                                    <li><span class="icon icon-yes"></span>In the Select Enemy Operative step, select an enemy operative within 2” of, and on the other side of, a door the active operative is touching. For the duration of that action, those operatives are treated as being within each other’s control range.</li>
                                    <li><span class="icon icon-no"></span>This action is treated as a Fight action. An operative cannot perform this action while within control range of an enemy operative, or if its base isn’t touching a door.</li>
                                </ul>
                            </div>
                        </div>
                        <p><em>This action allows an operative to fight through a door; it’s useful if the enemy is obstructing it and preventing your operatives from moving through.</em></p>
                    </div>
                </div>`
            },
            {
                title: 'Tomb World',
                content: `
                <div id="section-tomb_world" class="row basic-rules">
                    <div class="section">Tomb World</div>
                    <div class="col-12 intro">
                        <p>Killzone: Tomb World uses a 606mm x 703mm game board with a 6x7 grid system for setting up. It has 1x sarcophagus, 4x debris and 2x each other terrain feature specified on page 76-77. It also has 16x half pillars to complete terrain configuration. Note that some mission maps use less than this.</p>
                        <p><em><b>Designer’s note:</b> This killzone is similar to Killzone: Gallowdark from the Kill Team Core Book. To maintainconsistency of rules - especially for those printed elsewhere - we’ve kept the terms the same. For example, even though Killzone: Tomb World uses portals rather than hatches, we still call it a hatchway and operatives perform the <b>Operate Hatch</b> action.</em></p>
                    </div>
                    <div class="col-12 tomb_world-rule">
                        <h3 id="tomb_world-title-2" class="rules-title mt-3">Tomb World Wall</h3>
                        <p class="intro">A Tomb World wall terrain feature is Heavy and Wall terrain. Some walls include a hatchway (pg 55) or a breach point (pg 56).</p>
                        Wall terrain:
                        <ul>
                            <li>Operatives cannot move over or through Wall terrain (this takes precedence over all other rules).</li>
                            <li>Visibility cannot be determined over or through Wall terrain.</li>
                            <li>Other than to areas of the killzone (centre of the killzone, drop zones, etc.), distances cannot be measured over or through Wall terrain; they must be measured around it using the shorresources possible route.</li>
                            <li>For the purposes of cover and obscured, only the corners and ends of Wall terrain can intervene, unless the active operative has passed it (see examples on pg 54).</li>
                        </ul>
                        <figure class="figure"><img src="./resources/game_rules_files/tomb-world-walls-1.png" class="figure-img img-fluid rounded"></figure>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-walls-example-1.png" class="figure-img img-fluid rounded"><p>Operative A would usually be within 3” of operative B, but as distances cannot be measured over or through Wall terrain, it must be measured around the Tomb World wall. This would make operative A more than 3” from operative B.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-walls-example-2.png" class="figure-img img-fluid rounded"><p>Operative B is not in cover as a corner or end of the wall is not intervening. Note that minor parts of the wall that protrude do not make a corner or end alone; it must be the main structure of the wall that turns a corner or ends, as shown in the following diagrams.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-walls-example-3.png" class="figure-img img-fluid rounded"><p>A corner of the wall is intervening, therefore operative B is in cover.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-walls-example-4.png" class="figure-img img-fluid rounded"><p>Operative A has passed the corner of the wall, therefore it’s not intervening and operative B is not in cover. Note that if operative A was wholly on the left side of the dotted black line, the wall would be intervening and operative B would be in cover.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-walls-example-5.png" class="figure-img img-fluid rounded"><p>An end of the wall is intervening, therefore operative B is in cover.</p>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-walls-example-6.png" class="figure-img img-fluid rounded"><p>As the hatchway is open, an end of the wall is intervening. It’s more than 1” from both operatives, therefore operative B is obscured.</p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 tomb_world-rule">
                        <h3 id="tomb_world-title-3" class="rules-title mt-3">Hatchway</h3>
                        <p class="intro">A hatchway has two statuses: closed and open. It has two parts — an access point and a hatch — and their terrain types depend upon the hatchway’s status. Operatives can perform the <b>Operate Hatch</b> mission action to change its status. Hatchways begin the battle closed.</p>
                        <p><em>As an open hatchway’s access point is Exposed terrain, the walls either side of it must be used for cover and obscuring instead of the access point.</em></p>
                        <div class="tacop">
                            <div class="header">
                                <div>Operate Hatch</div>
                                <div class="ap-box">1APL</div>
                            </div>
                            <div class="content">
                                <ul>
                                    <li><span class="icon icon-yes"></span>Open or close a hatchway that’s access point is within the operative’s control range.</li>
                                    <li><span class="icon icon-yes"></span>An operative can perform this action during a <b>Dash</b> or <b>Reposition</b> action, and any remaining move distance can be used after it does so.</li>
                                    <li><span class="icon icon-no"></span>An operative cannot perform this action while within control range of an enemy operative, or if that hatchway is open and its access point is within an enemy operative’s control range.</li>
                                </ul>
                            </div>
                        </div>
                        <p><em>Opening a hatchway can cause the operative to be within control range of an enemy operative, in which case its Dash or Reposition action would immediately end (unless it has rules that allow it to move within control range of an enemy operative).</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-walls-hatchway-1.png" class="figure-img img-fluid rounded">
                                    <div class="sub-header">Closed</div>
                                    While a hatchway is closed:
                                    <ul>
                                        <li>Its hatch must be within its access point.</li>
                                        <li>The access point and hatch are Heavy and Wall terrain.</li>
                                    </ul>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-walls-hatchway-2.png" class="figure-img img-fluid rounded">
                                    <div class="sub-header">Open</div>
                                    While a hatchway is open:
                                    <ul>
                                        <li>Its hatch must be removed from the killzone.</li>
                                        <li>Its access point is Accessible, Insignificant and Exposed terrain.</li>
                                        <li>Its access point is also exposed terrain. This means the wall either side of it must be used for cover or obscuring instead.</li>
                                    </ul>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 tomb_world-rule">
                        <h3 id="tomb_world-title-4" class="rules-title mt-3">Breach Point</h3>
                        <p class="intro">A breach point has two statuses: closed and open. It has two parts - an access point and a breach wall- and their terrain types depend upon the breach point’s status. Breach points begin the battle closed. To open a breach point, operatives can perform the Breach mission action (at which point it cannot be closed again).</p>
                        <div class="tacop">
                            <div class="header">
                                <div>Breach</div>
                                <div class="ap-box">2APL</div>
                            </div>
                            <div class="content">
                                <ul>
                                    <li><span class="icon icon-yes"></span>Open a closed breach point thats access point is within the operative’s control range.</li>
                                    <li><span class="icon icon-yes"></span>An operative that has the word(s) “breach marker”, “grenadier” or “mine” on its datacard, or has a weapon with the Piercing 2 or Piercing Crits 2 weapon rule (excluding weapons that have the Blast or Torrent weapon rule) can perform this action for 1 less AP (to a minimum of 1AP), but it cannot do so during an activation/counteraction in which it performed the Charge or Shoot action (or vice versa).</li>
                                    <li><span class="icon icon-yes"></span>Roll one D6 separately for each operative that’s on the other side of the access point and has that access point within its control range: on a 4+, subtract 1 from that operative’s APL stat until the end of its next activation and inflict damage on it equal to the dice result halved (rounding up).</li>
                                    <li><span class="icon icon-no"></span>An operative cannot perform this action while within control range of an operative, or if that breach point is open.</li>
                                </ul>
                            </div>
                        </div>
                        <p><em>The elite operatives that form kill teams are specially equipped to overcome all manner of barriers. Some draw upon esoteric traits and adaptable skills to inventively force a route to their target. From point-blank firepower and atomic destabilisers to bio-acids and raw strength fuelled by faith, operatives have a variety of methods at their disposal to breach weak points. The forces involved can result in extreme damage, with whizzing debris and violent shock waves hitting those unlucky enough to be on the other side.</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-breachpoint-1.png" class="figure-img img-fluid rounded">
                                    <div class="sub-header">Closed</div>
                                    While a breach point is closed:
                                    <ul>
                                        <li>Its breach wall must be within its access point.</li>
                                        <li>The access point and breach wall are Heavy and Wall terrain.</li>
                                    </ul>
                                </figure>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-breachpoint-2.png" class="figure-img img-fluid rounded">
                                    <div class="sub-header">Open</div>
                                    While a breach point is open:
                                    <ul>
                                        <li>Its breach wall must be removed from the killzone.</li>
                                        <li>Its access point is Accessible and Insignificant terrain.</li>
                                        <li>Its access point is also Exposed terrain. This means the walls either side of it must be used for cover and obscuring instead.</li>
                                    </ul>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 tomb_world-rule">
                        <h3 id="tomb_world-title-5" class="rules-title mt-3">Teleport pad</h3>
                        <p class="intro">A teleport pad is Exposed, Insignificant and Vantage. Only one operative can be on it at once, and while an operative is on it, that operative cannot touch the killzone floor (in other words, an operative can’t be both on the teleport pad and on the killzone floor).</p>
                        <figure class="figure"><img src="./resources/game_rules_files/tw-teleport_pad-1.png" class="figure-img img-fluid rounded"></figure>
                        <p>From the start of the second turning point, whenever a friendly operative on a teleport pad performs the <b>Charge</b>, <b>Fall Back</b> or <b>Reposition</b> action, you can teleport it. If you do, don’t move it. Instead, remove it from the killzone and set it back up on the other teleport pad. It must still fulfil all other requirements of that action, otherwise it cannot teleport (e.g. if it’s the <b>Charge</b> action, the operative must finish that action within control range of an enemy operative). If another operative is on the other teleport pad when an operative teleports, swap them around (if it’s an enemy operative, its controlling player sets it up).</p>
                    </div>
                    <div class="col-12 tomb_world-rule">
                        <h3 id="tomb_world-title-6" class="rules-title mt-3">Sarcophagus and debris (light terrain)</h3>
                        <p class="intro">This is Light terrain.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/tw-lightrubble-example-1.png" class="figure-img img-fluid rounded"></figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 tomb_world-rule">
                        <h3 id="tomb_world-title-7" class="rules-title mt-3">Condensed Environment</h3>
                        <p class="intro">Weapons with the Blast, Torrent and/or x” Devastating (i.e. Devastating with a distance requirement) weapon rule also have the Lethal 5+ weapon rule (pg. 111).</p>
                    </div>
                    <div class="col-12 tomb_world-rule">
                        <h3 id="tomb_world-title-8" class="rules-title mt-3">On Guard</h3>
                        <p class="intro">Once during each enemy operative’s activation, after that enemy operative performs an action, you can interrupt that activation and select one friendly operative on guard to perform the <b>Fight</b> or <b>Shoot</b> action for free (including actions that are treated as such, e.g. <b>Hatchway Fight</b> opposite).</p>
                        <p>That friendly operative can even perform the <b>Shoot</b> action while within control range of an enemy operative (this takes precedence over the normal <b>Shoot</b> action conditions). This is known as a point-blank shot and has the following additional rules while your operative is doing it:</p>
                        <ul>
                            <li>Target the enemy operative within your operative’s control range (even if it wouldn’t normally be a valid target).</li>
                            <li>Worsen the Hit stat of your operative’s weapons by 1.</li>
                            <li>Until the end of the interrupted enemy operative’s activation, your operative cannot retaliate.</li>
                        </ul>
                        <p><em>Determine the target as normal for these actions. This means you don’t have to target the operative you interrupted.</em></p>
                        <div class="tacop">
                            <div class="header">
                                <div>Guard</div>
                                <div class="ap-box">1APL</div>
                            </div>
                            <div class="content">
                                <ul>
                                    <li><span class="icon icon-yes"></span>The operative goes on guard (see below) until any of the following are true:
                                        <ul>
                                            <li>It performs any action.</li>
                                            <li>An enemy operative ends an action within its control range and you don’t interrupt that activation (see below).</li>
                                            <li>Its order is changed.</li>
                                            <li>It’s the start of the next turning point.</li>
                                        </ul>
                                    </li>
                                    <li><span class="icon icon-no"></span>This action is treated as a <b>Shoot</b> action. An operative cannot perform this action while it has a Conceal order, or while it’s within control range of an enemy operative.</li>
                                </ul>
                            </div>
                        </div>
                        <p><em><b>Guard</b> is a powerful action that allows an operative to attack later, at the opportune moment. It can change the dynamic of the game, so try to avoid enemy operatives on guard, or consider how best to utilise it yourself. Use the token above to indicate any operatives that are on guard.</em></p>
                    </div>
                    <div class="col-12 tomb_world-rule">
                        <h3 id="tomb_world-title-9" class="rules-title mt-3">Hatchway Fight</h3>
                        <p class="intro"></p>
                        <div class="tacop">
                            <div class="header">
                                <div>Hatchway Fight</div>
                                <div class="ap-box">1APL</div>
                            </div>
                            <div class="content">
                                <ul>
                                    <li><span class="icon icon-yes"></span>Fight with the active operative (see fight sequence <a href="#" class="goToTabAndSection" data-tab="actions-tab" data-target="#fight-action">here</a>)</li>
                                    <li><span class="icon icon-yes"></span>In the Select Enemy Operative step, instead select an enemy operative within 2” of, and on the other side of, an open hatchway’s access point the active operative is touching. For the duration of that action, those operatives are treated as being within each other’s control range.</li>
                                    <li><span class="icon icon-no"></span>This action is treated as a <b>Fight</b> action. An operative cannot perform this action while within control range of an enemy operative, or if its base isn’t touching an open hatchway’s access point.</li>
                                </ul>
                            </div>
                        </div>
                        <p><em>This action allows an operative to fight across an open hatchway — useful if the enemy is obstructing it and preventing your operatives from moving through.</em></p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/hatchwayfight-example-1.png" class="figure-img img-fluid rounded"><p>Operative A’s base is touching an open hatchway’s access point. It can perform the <b>Hatchway Fight</b> action to fight against either operative B or C.</p>
                                </figure>
                            </div>
                        </div>
                    </div>
                </div>`
            }
        ],
        equipment: [
            {
                title: 'Universal Equipment',
                content: `
                <div id="section-gequipment" class="row basic-rules">
                    <div class="section">Universal Equipment</div>
                    <div class="col-12 intro">
                        <p>The following equipment options are available to all kill teams, alongside their faction equipment. You cannot select each option more than once per battle.</p>
                    </div>
                    <div class="col-12 gequipment-rule">
                        <h3 id="gequipment-title-0" class="rules-title mt-3">1x Ammo Cache</h3>
                        <div class="row intro mb-2">
                            <div class="col-sm-3 col-4 text-center pe-0 equipment-image-container"><img class="mx-auto" src="./resources/game_rules_files/ammo-cache.png"></div>
                            <div class="col-sm-9 col-8">
                                <p>Before the battle, you can set up one of your Ammo Cache markers wholly within your territory. Friendly operatives can perform the following mission action during the battle.</p>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12 unique-actions-section">
                                <div class="header">
                                    <div class="name-action">Ammo Resupply</div>
                                    <div class="ap-box">0AP</div>
                                </div>
                                <div class="content">
                                    <ul>
                                        <li><span class="icon icon-yes"></span> One of your Ammo Cache markers the active operative controls is used this turning point.</li>
                                        <li><span class="icon icon-yes"></span> Until the start of the next turning point, whenever this operative is shooting with a weapon from its datacard, you can re-roll one of your attack dice.</li>
                                        <li><span class="icon icon-no"></span> An operative cannot perform this action while within control range of an enemy operative, if that marker isn’t yours, or if that marker has been used this turning point.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gequipment-rule">
                        <h3 id="gequipment-title-1" class="rules-title mt-3">1x Comms Device</h3>
                        <div class="row intro mb-2">
                            <div class="col-sm-3 col-4 text-center pe-0 equipment-image-container"><img class="mx-auto" src="./resources/game_rules_files/comms-device.png"></div>
                            <div class="col-sm-9 col-8">
                                <p>Before the battle, you can set up one of your Comms Device markers wholly within your territory. While a friendly operative controls this marker, add 3" to the distance requirements of its <b>SUPPORT</b> rules that refer to friendly operatives (e.g., "select a friendly operative within 6" would be "within 9" instead"). Note you cannot benefit from your opponent’s Comms Device markers.</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gequipment-rule">
                        <h3 id="gequipment-title-2" class="rules-title mt-3">1x Mines</h3>
                        <div class="row intro mb-2">
                            <div class="col-sm-3 col-4 text-center pe-0 equipment-image-container"><img class="mx-auto" src="./resources/game_rules_files/mines.png"></div>
                            <div class="col-sm-9 col-8">
                                <p>Before the battle, you can set up up to one of your Mines markers wholly within your territory and more than 2" from other markers, access points and accesible terrain. The first time that marker is within an operative’s control range, remove that marker and inflict D3+3 damage on that operative.</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gequipment-rule">
                        <h3 id="gequipment-title-3" class="rules-title mt-3">1x Razor Wire</h3>
                        <div class="row intro mb-2">
                            <div class="col-sm-3 col-4 text-center pe-0 equipment-image-container"><img class="mx-auto" src="./resources/game_rules_files/razor-wire.png"></div>
                            <div class="col-sm-9 col-8">
                                <p>Razor wire is Exposed and Obstructing terrain. Before the battle, you can set it up wholly within your territory, on the killzone floor and more than 2" from all other equipment terrain features, access points and accesible terrain.</p>
                                <p><strong>Obstructing:</strong> Whenever an operative would cross over this terrain feature within 1" of it, treat the distance as an additional 1".</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gequipment-rule">
                        <h3 id="gequipment-title-4" class="rules-title mt-3">2x Light Barricades</h3>
                        <div class="row intro mb-2">
                            <div class="col-sm-3 col-4 text-center pe-0 equipment-image-container"><img class="mx-auto" src="./resources/game_rules_files/light-barricade.png"></div>
                            <div class="col-sm-9 col-8">
                                <p>Light barricades are Light terrain, except the feet, which are Insignificant and Exposed. Before the battle, you can set up any number of them wholly within your territory, on the killzone floor and more than 2" from other equipment terrain features, access points and accesible terrain.</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gequipment-rule">
                        <h3 id="gequipment-title-5" class="rules-title mt-3">1x Heavy Barricade</h3>
                        <div class="row intro mb-2">
                            <div class="col-sm-3 col-4 text-center pe-0 equipment-image-container"><img class="mx-auto" src="./resources/game_rules_files/heavy-barricade.png"></div>
                            <div class="col-sm-9 col-8">
                                <p>A heavy barricade is Heavy terrain. Before the battle, you can set it up wholly within <span class="text-info-emphasis">4"</span> of your drop zone, on the killzone floor and more than 2” from other equipment terrain features, access points and accesible terrain.</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gequipment-rule">
                        <h3 id="gequipment-title-6" class="rules-title mt-3">2x Ladders</h3>
                        <div class="row intro mb-2">
                            <div class="col-sm-3 col-4 text-center pe-0 equipment-image-container"><img class="mx-auto" src="./resources/game_rules_files/ladder.png"></div>
                            <div class="col-sm-9 col-8">
                                <p>Ladders are Exposed terrain. Before the battle, you can set up any number of them as follows:</p>
                                <ul>
                                    <li><span class="icon icon-info"></span> Wholly within your territory.</li>
                                    <li><span class="icon icon-info"></span> Upright against terrain that has a height of at least 2".</li>
                                    <li><span class="icon icon-info"></span> More than 2" from other equipment terrain features.</li>
                                    <li><span class="icon icon-info"></span> More than 1" from doors and access points.</li>
                                </ul>
                                <p>Additionally, an operative can either move thorugh ladders as if they aren't there (but cannot finish on them), or climb them. Once per action, whenever an operative is climbing this terrain feature, treat the vertical distance as 1". Note that if an operative then continues climbing another terrain feature during that action (including another ladder), that distance is determined as normal.</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gequipment-rule">
                        <h3 id="gequipment-title-7" class="rules-title mt-3">1x Portable Barricade</h3>
                        <div class="row intro mb-2">
                            <div class="col-sm-3 col-4 text-center pe-0 equipment-image-container"><img class="mx-auto" src="./resources/game_rules_files/portable-barricade.png"></div>
                            <div class="col-sm-9 col-8">
                                <p>A portable barricade is Light, Protective and Portable terrain. Before the battle, you can set it up wholly within your territory, on the killzone floor and more than 2" from all other equipment terrain features, access points and accesible terrain.</p>
                                <p><b>Protective:</b> While an operative is in Cover behind this terrain feature, improve its Save stat by 1 (to a maximum of 2+).</p>
                                <p><b>Portable:</b> This terrain feature only provides cover while an operative is connected to it and if the shield is intervening (ignore its feet). Operatives connected to the inside of it can perform the following unique action during the battle.</p>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12 unique-actions-section">
                                <div class="header">
                                    <div class="name-action">Move with Barricade</div>
                                    <div class="ap-box">1AP</div>
                                </div>
                                <div class="content">
                                    <ul>
                                        <li><span class="icon icon-yes"></span> The same as the <b>Reposition</b> action, except the active operative can move no more than its Move stat minus 2" and cannot climb, drop, jump or use any kill team's rules that remove it and set it back up again (e.g. HEARTHKYN SALVAGER FLY, MANDRAKE SHADOW PASSAGE).</li>
                                        <li><span class="icon icon-yes"></span> Before this operative moves, remove the portable barricade it is connected to. After the operative moves, set up the portable barricade so that it is once again<span class="text-info-emphasis">, but the portable barricade cannot be set up within 2" of other equipment terrain features, access points or Accessible terrain. If this is not possible, the portable barricade is not set up again</span>.</li>
                                        <li><span class="icon icon-no"></span> This action is treated as a <b>Reposition</b> action. An operative cannot perform the Move with Barricade action in the same turning point in which it performed the <b>Fall Back</b> or <b>Charge</b> actions.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <figure class="figure"><img src="./resources/game_rules_files/portable_barricade-1.png" class="figure-img img-fluid rounded"><p>The operative must contact both feet of the inside of the protable barricade to be connected to it.</p>
                                </figure>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gequipment-rule">
                        <h3 id="gequipment-title-8" class="rules-title mt-3">Utility Grenades</h3>
                        <p class="intro">When you select this equipment, select two utility grenades (2 smoke, 2 stun, or 1 smoke and 1 stun). Each selection is a unique action your operatives can perform, but your kill team can only use that weapon a total number of times during the battle equal to your selection.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <div class="tacop">
                                    <div class="header">
                                        <div>SMOKE GRENADE</div>
                                        <div class="ap-box">1AP</div>
                                    </div>
                                    <div class="content">
                                        <ul>
                                            <li><span class="icon icon-yes"></span>Place one of your smoke grenade markers within 6" of this operative. It must be visible to this operative or set on vantage terrain or a terrain feature visible to this operative. The marker creates a 1" horizontally and vertically unlimited smoke area from it (but not below it).</li>
                                            <li><span class="icon icon-yes"></span>While an operative is wholly within a smoke area, it is considered obscured to operatives more than 2" away from it and vice versa. Additionally, when an operative shoots at an enemy operative that is wholly within a smoke area, the Piercing rule is ignored unless both operatives are within 2" of each other.</li>
                                            <li><span class="icon icon-yes"></span>In the Ready Step of the next Strategy Phase, roll a D3. Remove that smoke grenade marker once a number of activations equal to the result of that D3 is completed, or at the end of the turning point (whichever occurs first).</li>
                                            <li><span class="icon icon-no"></span>An operative cannot perform this action while within the control range of an enemy operative, or if the total number of times your kill team can perform it has been reached.</li>
                                        </ul>
                                        <figure class="figure"><img src="./resources/game_rules_files/utilitygrenades-example-1.png" class="figure-img img-fluid rounded"></figure>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <div class="tacop">
                                    <div class="header">
                                        <div>STUN GRENADE</div>
                                        <div class="ap-box">1AP</div>
                                    </div>
                                    <div class="content">
                                        <ul>
                                            <li><span class="icon icon-yes"></span>Select an enemy operative within 6" of this operative and visible to it. That operative and each other operative within 1" of it makes a stun check. To make a stun check, roll a D6: if the result is 3+, subtract 1 from its APL stat until the end of its next activation.</li>
                                            <li><span class="icon icon-no"></span>An operative cannot perform this action while within control range of an enemy operative, or if you have reached the total number of times your kill team can perform it.</li>
                                        </ul>
                                        <figure class="figure"><img src="./resources/game_rules_files/utilitygrenades-example-2.png" class="figure-img img-fluid rounded"></figure>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 gequipment-rule">
                        <h3 id="gequipment-title-9" class="rules-title mt-3">Explosive Grenades</h3>
                        <p class="intro">The forces of the 41st Millennium utilise a wide range of offensive grenades, from simple fragmentation grenades to plasma and gravitic concussion grenades, and even more exotic devices employed to pierce enemy armour.</p>
                        <p>When you select this equipment, select two explosive grenades (2 frag, 2 krak, or 1 frag and 1 krak). Each selection is a unique weapon your operatives can use, but your kill team can only use that weapon a total number of times during the battle equal to your selection.</p>
                        <div class="row rules-examples">
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <div class="weapons-table col-12 p-0 pt-2 position-relative">
                                    <table>
                                        <tbody>
                                            <tr>
                                                <th class="text-start ps-2">Name</th>
                                                <th>A</th>
                                                <th>BS</th>
                                                <th>D</th>
                                            </tr>
                                            <tr>
                                                <td class="text-start ps-2">Frag Grenade</td>
                                                <td>4</td>
                                                <td>4+</td>
                                                <td>2/4</td>
                                            </tr>
                                            <tr>
                                                <th colspan="4" class="text-start ps-2">WEAPON RULES</th>
                                            </tr>
                                            <tr>
                                                <td colspan="4" class="text-start ps-2">Range 6", Blast 2", Saturate</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                    <figure class="figure"><img src="./resources/game_rules_files/explosivegrenades-example-1.png" class="figure-img img-fluid rounded"></figure>
                                </div>
                            </div>
                            <div class="col-12 col-md-6 col-lg-3 rules-example">
                                <div class="weapons-table col-12 p-0 pt-2 position-relative">
                                    <table>
                                        <tbody>
                                            <tr>
                                                <th class="text-start ps-2">Name</th>
                                                <th>A</th>
                                                <th>BS</th>
                                                <th>D</th>
                                            </tr>
                                            <tr>
                                                <td class="text-start ps-2">Krak Grenade</td>
                                                <td>4</td>
                                                <td>4+</td>
                                                <td>4/5</td>
                                            </tr>
                                            <tr>
                                                <th colspan="4" class="text-start ps-2">WEAPON RULES</th>
                                            </tr>
                                            <tr>
                                                <td colspan="4" class="text-start ps-2">Range 6", Piercing 1, Saturate</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                    <figure class="figure"><img src="./resources/game_rules_files/explosivegrenades-example-2.png" class="figure-img img-fluid rounded"></figure>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`
            }
        ]
    };

    const searchInput = document.getElementById('rules-search-input');
    const searchButton = document.getElementById('rules-search-button');
    const searchResultsContainer = document.getElementById('search-results');
    const principlesContainer = document.getElementById('principles-content');
    const actionsContainer = document.getElementById('actions-content');
    const weaponsContainer = document.getElementById('weapons-content');
    const terrainContainer = document.getElementById('terrain-content');
    const equipmentContainer = document.getElementById('equipment-content');

    function renderRules() {
        console.log('Rendering rules...');
        let principlesHtml = '';
        rulesData.principles.forEach(section => {
            principlesHtml += section.content;
        });
        principlesContainer.innerHTML = principlesHtml;

        let actionsHtml = '';
        rulesData.actions.forEach(section => {
            actionsHtml += section.content;
        });
        actionsContainer.innerHTML = actionsHtml;

        let weaponsHtml = '';
        rulesData.weapons.forEach(section => {
            weaponsHtml += section.content;
        });
        weaponsContainer.innerHTML = weaponsHtml;

        let terrainHtml = '';
        rulesData.terrain.forEach(section => {
            terrainHtml += section.content;
        });
        terrainContainer.innerHTML = terrainHtml;

        let equipmentHtml = '';
        rulesData.equipment.forEach(section => {
            equipmentHtml += section.content;
        });
        equipmentContainer.innerHTML = equipmentHtml;
        console.log('Rules rendered.');
    }

    function searchRules(searchTerm) {
        searchResultsContainer.innerHTML = '';
        if (searchTerm.length < 3) {
            searchResultsContainer.style.display = 'none';
            return;
        }
        searchResultsContainer.style.display = 'block';

        const results = [];
        const lowerCaseSearchTerm = searchTerm.toLowerCase();

        ['principles', 'actions', 'weapons', 'terrain', 'equipment'].forEach(category => {
            rulesData[category].forEach(section => {
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = section.content;

                const titles = tempDiv.querySelectorAll('.rules-title');
                titles.forEach(title => {
                    if (title.textContent.toLowerCase().includes(lowerCaseSearchTerm)) {
                        results.push({ title: title.textContent, id: title.id, category: category });
                    }
                });
            });
        });


        if (results.length > 0) {
            results.forEach(result => {
                const resultItem = document.createElement('a');
                resultItem.href = `#${result.id}`;
                resultItem.classList.add('list-group-item', 'list-group-item-action');
                resultItem.textContent = result.title;
                resultItem.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    const tabButton = document.getElementById(`${result.category}-tab-button`);
                    if(tabButton) {
                        const tab = new bootstrap.Tab(tabButton);
                        tab.show();
                    }

                    setTimeout(() => {
                        const targetElement = document.getElementById(result.id);
                        if (targetElement) {
                            targetElement.scrollIntoView({ behavior: 'smooth' });
                        }
                    }, 200);
                    searchResultsContainer.style.display = 'none';
                    searchInput.value = '';
                });
                searchResultsContainer.appendChild(resultItem);
            });
        } else {
            const noResults = document.createElement('div');
            noResults.classList.add('list-group-item');
            noResults.textContent = 'No results found.';
            searchResultsContainer.appendChild(noResults);
        }
    }

    function init() {
        console.log('Initializing rules...');
        renderRules();

        searchButton.addEventListener('click', () => {
            searchRules(searchInput.value);
        });

        searchInput.addEventListener('input', () => {
            searchRules(searchInput.value);
        });

        document.addEventListener('click', (e) => {
            if (!searchResultsContainer.contains(e.target) && e.target !== searchInput) {
                searchResultsContainer.style.display = 'none';
            }
        });
    }

    init();
});
