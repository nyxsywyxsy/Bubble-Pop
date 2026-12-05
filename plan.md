
# Plan: Bubble Pop

## Final Development Phase — Post Playtest 2

## Project

Bubble Pop is a collaborative, phone-based experience that explores the phone as an unusual communication interface. The project creates a temporary creative ecosystem where participants can discover, create, alter, and build upon media created by other people.

Instead of communicating through conventional messages, participants interact with drawings and written prompts through bubbles. Everything someone contributes becomes part of another person's experience.

Bubble Pop currently has two separate experiences within one application: Collective and Anonymous.

Both experiences use the same overall visual identity, existing p5-phone Share connection, and drawing interface, but explore different forms of creative collaboration.

The current prototype is functional and has already been tested with participants during Playtest 2.

This development phase focuses on refining the existing experience based on the feedback and observations from Playtest 2, resolving technical issues, improving the clarity of interactions, and allowing Collective Mode to function independently without someone having to facilitate the experience.

This is the final development phase before the Final Presentation.

The project should not be rebuilt or redesigned. All existing working features should remain unless a specific change is described in this plan.

### Collective

Collective is a structured collaborative experience where participants use their own phones to take turns developing one shared artwork.

Participants can contribute to the drawing, pass their turn, explore previous versions of the artwork, and interact with surrounding floating bubbles while waiting.

The final development phase will introduce an automated turn system that assigns participants an order, communicates whose turn it is, prevents simultaneous drawing, and provides a clear ending to each collaborative drawing.

Once everyone has had an opportunity to contribute, participants will have a moment to appreciate the artwork they created together before voting on whether they want to begin another round.

### Anonymous

Anonymous is an unstructured collaborative experience where participants can freely discover drawings, written prompts, and other people's interpretations through floating mystery bubbles.

Participants can contribute to existing artwork, respond to prompts, create something new, or pass and continue exploring.

The Anonymous collection develops through participants' individual contributions during the experience.

Anonymous Mode is already functional and its existing interactions should remain unchanged.

The only changes that should affect Anonymous Mode during this development phase are making brush colours and brush sizes local and improving the instructions for the brush-size interaction.

## The question

How can a phone become a space for anonymous and unexpected communication through temporary shared creative media?

Bubble Pop explores how different forms of collaboration affect what people create, how they approach other people's artwork, and how they interact with each other.

Collective explores a structured form of collaboration where participants work towards one shared creative outcome.

Anonymous explores a less structured form of collaboration where participants independently discover and contribute to an evolving collection.

The final development phase also explores whether Collective can become a self-guided experience that does not require someone to explain or organize the turn order.

## Playtest 2 findings

The second playtest tested the two completed modes with participants who had not previously experienced the project.

The following findings inform the final revisions.

### Structured and unstructured collaboration

Participants generally preferred Anonymous Mode because they had more freedom in what they could create, more options for how they could interact, and did not have to wait for other participants.

However, participants also enjoyed Collective Mode because everyone contributed to the same artwork and could see how it developed.

Several participants compared the experience to Exquisite Corpse and Gartic Phone.

Both modes should remain because they offer different forms of collaboration.

### Creative direction

Participants generally preferred written prompts and existing collaborative drawings over completely blank drawing bubbles.

Having something to respond to or build upon gave participants more direction and made it easier to begin contributing.

The existing written prompts and collaborative artworks should remain.

### Anonymity and creative decisions

Participants mentioned being more careful with their contributions in Collective Mode because they did not want to ruin another person's drawing or make it difficult for someone else to contribute.

However, most participants did not think having their name attached to their work would significantly change what they drew.

This suggests that the structure of collaboration may influence creative decisions more than anonymity alone.

### Shared drawing tool issues

During the playtest, brush colours and brush sizes changed across participants' phones whenever another participant adjusted their settings.

This interfered with participants' ability to control their own drawings.

Unexpectedly, some participants enjoyed this as a form of sabotage because it encouraged more direct communication and discussion between them.

Although this revealed another possible direction for the project, intentional sabotage will not be introduced during this development phase.

Brush colours and brush sizes should instead become local settings.

### Physical interactions

Participants enjoyed the tilt interaction but mentioned that it was not immediately clear how to use it.

Some participants forgot that they needed to tilt their phones after activating the brush-size adjustment.

Others attempted to adjust the brush size manually.

Participants suggested introducing a small instructional message that appears the first time someone uses the feature.

The tilt interaction should remain, but its instructions should be improved.

The existing shake interactions and instructions do not require changes.

## The experience

### Opening screen

The existing opening screen should remain unchanged.

Participants can choose between:

- COLLECTIVE — Develop a shared artwork together.
- ANONYMOUS — Explore an evolving collection of artworks.

Both experiences continue using the same public GitHub Pages link.

The existing initial mode selection confirmation and motion permission system should remain.

Participants should still be able to return to the mode selection screen and switch experiences.

Switching modes must not erase the other experience's data.

### Drawing tools

The existing drawing interface should remain visually and functionally consistent.

The current tools include:

- Existing eight-colour palette.
- Brush-size adjustment.
- Tilt-controlled brush size.
- Manual brush-size slider.
- Eraser.
- Zoom-in and zoom-out controls.
- Centred circular drawing area.

The drawing palette, colours, brush-size range, zoom range, and overall layout should not be redesigned.

#### Local brush colours

Brush colour must become a local setting on each participant's phone.

When someone selects a colour:

- Their own selected colour changes.
- Their own palette selection indicator updates.
- Their future drawing strokes use that colour.
- Other participants' selected colours remain unchanged.

Brush colour must not be read from or written to the shared room as an active drawing tool setting.

Each completed drawing stroke must still store its own colour so that the artwork appears correctly on every participant's phone.

Making the brush colour local must not make the artwork itself local.

Both Collective and Anonymous must use local brush colour settings.

The selected colour should remain available while a participant is using the experience.

There is no requirement to save the selected colour after closing or refreshing the application.

#### Local brush sizes

Brush size must also become a local setting on each participant's phone.

When someone changes their brush size:

- Their own brush-size slider updates.
- Their own brush-size indicator updates.
- Their own future strokes use the selected size.
- Other participants' brush sizes remain unchanged.

Both methods of adjusting brush size must remain functional:

- Tilting the phone while brush-size adjustment is active.
- Manually selecting a size using the existing slider.

Each stroke must continue storing its own brush weight.

Other participants must see the correct stroke thickness when completed artwork is synchronized.

Brush size must be local in both Collective and Anonymous.

The current eraser behaviour must continue using the participant's own active brush-size setting where applicable.

#### Shared zoom

Zoom must retain its existing behaviour.

Do not convert the existing shared Collective zoom setting into a local setting.

Do not change the existing Anonymous zoom implementation.

Zoom should continue changing how the artwork is displayed without permanently modifying its normalized drawing coordinates.

The artwork must remain centred.

Do not introduce panning or change the zoom limits.

#### First-time brush-size instructions

A small instructional pop-up should appear the first time a participant presses the brush-size button.

The pop-up should use the existing visual style of Bubble Pop.

The instructions should say:

"tilt your phone left or right to change your brush size. tap the brush size button again when you're done."

The pop-up should also explain:

"you can also tap the size slider to adjust it manually."

The pop-up should include a GOT IT button.

When the participant presses GOT IT:

- The instructional pop-up closes.
- The existing tilt adjustment interaction begins.
- Motion permission is requested if necessary.
- The tilt baseline is established correctly.
- The participant can adjust their brush size.

The instructions should only appear once per participant's application session.

They should not appear again when the participant switches between Collective and Anonymous.

The instruction state must remain local.

One participant opening or dismissing the instructions must not affect anyone else's phone.

The pop-up must prevent accidental drawing or interaction with buttons underneath it.

The existing ability to manually adjust the slider should remain available, including when motion permissions are unavailable.

Tilting should only adjust brush size while the brush-size adjustment feature is active.

The existing shake instructions should remain unchanged.

## Collective experience

### General structure

Collective should become a self-guided experience.

Participants should no longer require someone to manually assign numbers, explain whose turn it is, or tell them when the drawing is finished.

The application should manage:

- Participant registration.
- Participant numbering.
- Turn order.
- The current participant.
- Drawing permissions.
- Waiting and drawing states.
- Turn completion notifications.
- Inactive participants.
- Late participants.
- Round completion.
- Appreciation of the final artwork.
- Voting to begin another round.

The existing artwork, drawing tools, version history, bubble animations, and collective bubble-pop counter should remain.

### Participant tracking

The application needs to distinguish between participants who are connected to the Share room and participants who are actively using Collective Mode.

Both modes use the same Share room.

Someone using Anonymous Mode should not be included in the Collective participant queue.

The existing p5-phone Share participant tracking should be investigated and used where possible.

The professor's existing examples demonstrate participant counting, so this should be used as a starting point rather than introducing another networking system.

The exact participant tracking API and available connection events must be verified before implementing the automated queue.

Each participant should have a unique temporary internal identifier.

The identifier should allow the application to recognize a participant throughout their current visit.

Participants should not need to enter their names or create accounts.

Only their assigned participant number should be displayed publicly.

### Participant counter

A participant counter should be added to the Collective header.

For example:

"participants: 6"

The counter should display how many participants are currently included in the active Collective queue.

It should update when:

- Someone enters Collective.
- Someone leaves Collective.
- Someone switches to Anonymous.
- Someone disconnects.
- Someone rejoins.
- A new round begins.

The participant counter should also help with troubleshooting during development.

During testing, it should be possible to compare the displayed count with the actual number of phones being used.

The participant count must be consistent across connected Collective participants once shared state has synchronized.

### Starting the experience

When participants first enter a new Collective drawing, they should be presented with the existing circular drawing area and surrounding bubbles.

Before the drawing begins, the main bubble should display:

"who wants to start?"

An I'LL START button should be available.

Any participant can volunteer to begin the drawing.

The first successfully accepted volunteer becomes Participant 1.

Everyone else currently in Collective is assigned a participant number based on their order of entry.

For example:

- Volunteer becomes Participant 1.
- Next participant becomes Participant 2.
- Next participant becomes Participant 3.
- Continue until everyone has an assigned number.

The turn order should be stored in shared state so that all phones agree on the sequence.

Only one volunteer should be accepted.

If two participants press I'LL START at approximately the same time, the system must resolve the selection before allowing anyone to draw.

The drawing must not begin automatically on multiple phones.

Once the volunteer has been accepted and the order has been established, Participant 1 receives the first turn.

### Participant numbers

Each participant should be able to see their own assigned number.

For example:

"you are player 3"

The interface should also display the current participant's number.

For example:

"current player: 2"

The participant number identifies the person's position in the group.

The completed turn counter identifies how many turns have been completed.

The artwork version number identifies how many successful drawing contributions have changed the artwork.

These are separate values and should not be treated as interchangeable.

For example, someone passing their turn increases the turn counter but does not increase the artwork version.

The existing version and turn counters should remain visible.

Participant numbers should remain stable during a round, even if someone leaves.

Do not renumber everyone halfway through a drawing.

### Waiting for a turn

Participants who are not currently allowed to draw should still be able to interact with the existing waiting bubbles.

They should be able to:

- Pop ordinary floating bubbles.
- Explore previous versions of the drawing.
- Shake their phone to pop a version preview.
- Select their own brush colour.
- Adjust their own brush size.
- View the current shared drawing.

Their MY TURN and PASS buttons should be visibly disabled.

The application must also prevent the actual button actions from running.

Visually disabling the buttons alone is not sufficient.

Do not display a separate "you're up next" message for the participant who is second in the turn sequence.

Only the participant whose turn it currently is should receive a personal turn notification.

### Receiving a turn

When it becomes a participant's turn, a message should appear over their main drawing bubble.

The message should say:

"it's your turn!"

"press MY TURN to begin."

The existing MY TURN and PASS buttons should become available.

The message should remain visible until:

- The participant presses MY TURN.
- The participant presses PASS.
- The waiting timer expires.

There should not be a separate confirmation button.

Pressing MY TURN acts as the confirmation that the participant is ready to begin.

Once MY TURN is pressed and the drawing lock is confirmed, the message disappears and the drawing interface becomes active.

The turn notification should only appear on the phone belonging to the current participant.

Other participants should continue seeing the shared drawing.

### Waiting timer

Once a participant receives their turn, they should have 30 seconds to begin or pass.

A visible countdown should appear on their phone.

For example:

"30 seconds to start your turn"

The countdown should decrease until the participant begins drawing or passes.

The timer should use a shared turn deadline so that different phones do not independently decide when a turn has expired.

If the participant presses MY TURN before the timer expires:

- The waiting timer stops.
- The participant can begin drawing.
- The drawing lock becomes active.

If the participant presses PASS:

- Their turn ends.
- The turn counter increases.
- The artwork version remains unchanged.
- The next participant receives their turn.

If the participant does neither before the countdown reaches zero:

- Their turn is automatically passed.
- The turn counter increases.
- The artwork version remains unchanged.
- The next participant receives their turn.

Only one automatic pass should occur for each expired turn.

Multiple phones must not independently advance the queue several times for the same expired turn.

The timer is only for waiting to start a turn.

There should be no time limit once someone has started drawing.

### Drawing lock

Only the participant whose turn it is should be permitted to draw.

When that participant presses MY TURN, the system should establish a shared drawing lock associated with their internal identifier and current turn.

Everyone else's MY TURN and PASS buttons should remain disabled.

If another participant attempts to trigger a drawing action, it must be rejected.

The drawing lock should remain active until the current participant:

- Presses FINISH.
- Disconnects and exceeds the permitted recovery period.
- Leaves Collective Mode.
- Otherwise loses valid ownership of the current turn.

A drawing lock must not permanently block the experience when someone disconnects.

The existing drawing lock implementation should be inspected before creating a new one.

If a working lock already exists, it should be preserved and adapted rather than duplicated.

The automated queue and the drawing lock must work together.

Having the correct participant number alone should not allow someone to bypass the lock.

Having a drawing lock alone should not allow someone to draw outside their assigned turn.

### Someone is drawing notification

When a participant is actively drawing, everyone else should see the following text over the main drawing bubble:

"someone is drawing right now"

The text should remain visible while the drawing lock is active.

The notification should not block interaction with the surrounding bubbles.

Participants should still be able to prepare their local drawing tools.

The notification should not appear on the active participant's phone.

The notification should disappear when the participant finishes or the drawing lock is safely released.

Use a small dark background behind the text where necessary so the message remains readable over the artwork.

The notification should match the existing Bubble Pop aesthetic.

### Finishing a turn

When the active participant presses FINISH:

1. Finalize their current drawing stroke.
2. Confirm that they still own the current turn and drawing lock.
3. Add their completed strokes to the shared artwork.
4. Save the appropriate version snapshot.
5. Update the artwork version if the drawing has changed.
6. Increase the completed turn counter.
7. Release the drawing lock.
8. Mark the participant's turn as completed.
9. Determine the next eligible participant.
10. Display the turn completion notification.
11. Activate the next participant after the notification ends.

The artwork should update across all connected Collective phones.

The existing version history system should remain functional.

Each successful contribution should continue creating a new artwork version.

Finishing without adding any strokes should count as completing a turn without creating an unnecessary artwork version.

Repeated FINISH inputs must not submit the same contribution twice or advance multiple turns.

### Turn completion notification

When a participant finishes, a temporary notification should appear over the main drawing bubble on all Collective phones.

For example:

"turn 3 is done!"

"player 4 is up next"

This is a shared notification that communicates the completed turn and the next participant.

It is not a personal "you're up next" notification.

The completion notification should remain visible for approximately four seconds.

This duration should be configurable within the desired three-to-five-second range.

There should be no confirmation or dismissal button.

The notification should disappear automatically.

The next participant's 30-second waiting timer should not begin until the completion notification has finished.

After the notification ends:

- The interface returns to its normal appearance.
- The next participant receives their personal "it's your turn!" message.
- Their MY TURN and PASS buttons become available.
- Their waiting timer begins.

If someone passes their turn, the notification should instead communicate that the turn was passed.

For example:

"turn 3 was passed"

"player 4 is up next"

If the final participant has finished, the notification should not reference a nonexistent next participant.

The application should instead transition to the finished drawing state.

### Version history and waiting bubbles

The existing Collective version history should remain unchanged except where necessary to support round transitions.

Previous versions should continue appearing as floating preview bubbles.

Participants should still be able to:

- Tap a version bubble.
- Expand the preview.
- View the version number.
- See the dimmed or blurred background.
- Shake their phone to pop the preview.

Previous versions remain view-only.

Opening a previous version must not replace the current artwork or affect another participant's screen.

The existing ordinary floating bubbles and pop animations should remain.

The existing Collective bubble-pop counter behaviour should remain.

Do not introduce new bubble types or change the number of surrounding bubbles during this development phase.

If a participant is viewing a previous version when their turn arrives, their personal turn notification should become visible when they return to the main drawing.

The 30-second waiting timer should still remain consistent with the shared turn deadline.

### Participants joining halfway through

If someone enters Collective after a drawing has already begun, they should be added to the end of the existing turn order.

They should receive the next unused participant number.

For example, if the original group contains six participants, a new participant becomes Player 7.

The current participant should not be interrupted.

Previously completed turns should not be repeated.

The new participant should be able to:

- View the current artwork.
- See their participant number.
- See the participant counter.
- Pop waiting bubbles.
- Explore previous versions.
- Prepare their drawing tools.
- Wait for their assigned turn.

They should receive the same turn notification and waiting timer when their turn arrives.

Once the drawing has entered its final appreciation or voting phase, new participants should not reopen the completed round.

They can view the final artwork and become eligible for the next round if the group continues.

### Participants leaving

The application should detect when someone leaves Collective or switches to Anonymous.

When a waiting participant leaves:

- Remove them from the active queue.
- Update the participant counter.
- Skip their position when determining the next participant.

When the current participant leaves before beginning:

- End their waiting state.
- Advance safely to the next available participant.

When someone disconnects while drawing:

- Allow a short recovery period where appropriate.
- Release their drawing lock if they do not return.
- Advance to the next available participant.
- Preserve the last successfully submitted shared artwork.

Unsubmitted local strokes may be lost if the participant closes or disconnects before finishing.

Do not promise recovery of unfinished drawings unless the existing system supports it.

A participant who returns to Collective should be added back into the queue without creating duplicate participant records.

Their previous completed contribution should remain in the artwork.

The application must not become stuck because an unavailable participant remains in the turn order.

If nobody is connected, stale drawing locks, timers, and voting states should not permanently block a future group.

The appropriate empty-room recovery behaviour must be verified with the existing Share system.

### Completing a drawing

A Collective round should end once every eligible participant in the current queue has either:

- Completed their drawing contribution.
- Passed their turn.
- Had their waiting timer expire.
- Left the experience and been safely removed from the remaining queue.

Do not automatically repeat the turn order.

The drawing should enter a completed state.

Everyone should see the same final artwork.

MY TURN and PASS should become unavailable.

No additional drawing contributions should be accepted during the completed state.

The interface should display:

"drawing is finished!"

The final artwork should remain clearly visible.

Participants should have a short moment to appreciate what they created together without immediately being asked to make another decision.

The proposed initial appreciation period is 10 seconds.

This timing can be adjusted after testing.

During this period:

- The completed artwork remains visible.
- The version number remains visible.
- The completed turn count remains visible.
- The participant counter remains visible.
- No voting buttons appear yet.
- No new drawing round begins automatically.
- No intrusive pop-up should cover the finished artwork.

The existing bubble aesthetic should remain, but temporary notifications should not interrupt the appreciation of the final drawing.

### Voting to start another round

After the appreciation period, the prompt at the top of the screen should say:

"drawing is finished!"

"start another round?"

Two voting buttons should appear:

YES

NO

A shared vote counter should be visible.

For example:

YES: 4

NO: 2

The interface should also display how many eligible participants have voted.

Each eligible participant should be allowed one vote per round.

The system must prevent repeated voting from increasing the vote count more than once.

After someone votes, their selected option should be visually identifiable.

Vote counts should update across all Collective phones.

The voting system should not use participant names.

Votes should be associated internally with the participant's temporary identifier.

The group decision should be determined by a majority vote.

The proposed default is:

- YES requires more than half of the eligible participants to vote YES.
- NO requires more than half of the eligible participants to vote NO.
- Participants who leave during voting should be removed from the eligible voting group.
- Participants who arrive after voting begins should not alter the current voting result.
- The voting period should have a proposed maximum duration of 30 seconds.
- If no YES majority is reached before the voting period ends, keep the finished drawing.
- A tied vote should keep the finished drawing.

The voting decision should be finalized once.

Multiple phones must not independently start different rounds.

The final voting result should synchronize across all phones before any drawing state is reset.

### If the group votes YES

A new Collective round should begin.

The proposed behaviour is to start a new blank drawing while retaining the current participating group.

Before resetting the drawing, everyone should have already received the final appreciation period and voting result.

The new round should reset the drawing-specific information:

- Current drawing strokes.
- Artwork version number.
- Completed turn counter.
- Previous version records from the completed drawing.
- Current drawing lock.
- Previous turn deadline.
- Previous turn completion notification.
- Completed participant turns.
- Previous votes.
- Completed drawing state.

The existing Collective bubble-pop counter should remain cumulative within the same group session unless the current implementation requires a separate session reset.

The currently connected Collective participants should remain registered.

A new volunteer should be selected to begin the next drawing.

The participant order should be established again with the volunteer as Participant 1.

Do not immediately force the previous starting participant to begin again.

The experience should return to:

"who wants to start?"

Starting a new Collective round must not erase or modify anything in Anonymous Mode.

There should be no new storage system for archiving completed drawings.

### If the group votes NO

The drawing should remain finished.

Everyone should continue being able to see the final artwork.

The application should not clear the artwork or automatically begin another round.

The drawing controls should remain unavailable.

Participants should be able to return to the mode selection screen using the existing MODES option.

The final artwork should remain available while the current Collective session is active.

The next group's starting behaviour should be tested against the existing room retention system.

The application should not accidentally reopen a completed round or leave future participants permanently stuck on an old voting screen.

## Anonymous experience

Anonymous Mode should remain as it currently exists.

The final development phase must not redesign its interactions or introduce new features beyond the confirmed local drawing settings and instructional pop-up.

### Mystery bubbles

The existing floating mystery bubbles should continue flowing across the screen.

Every mystery bubble should continue displaying a question mark before it is opened.

The current number of bubbles, movement, appearance, and balance of free drawing bubbles should remain unchanged.

The different bubble types should continue to include:

- Existing collaborative artwork.
- Original written prompts.
- Independent responses to written prompts.
- Free drawing bubbles.

### Collaborative artwork bubbles

Existing collaborative artworks should remain available to discover.

Participants should be able to view the latest version of a collaborative artwork.

They should retain the ability to contribute to the artwork or pass.

Successful contributions should update the existing artwork according to its current implementation.

Previous artwork versions should remain stored where the current code already supports them.

Do not introduce a new visible Anonymous version history system.

### Original written prompts

The existing written prompts should remain unchanged.

The current prompts include:

- Draw your favourite food.
- Draw your favourite flower.
- Draw a person.
- Draw your favourite animal.
- Draw your pet.
- Draw a silly face.
- Draw your favourite fruit.
- Draw a funny-looking monster.

The original written prompt bubbles should not be overwritten when someone responds.

Participants should continue being able to create their own drawings in response to the prompts.

### Independent prompt responses

Responses to written prompts should remain separate artworks within the Anonymous collection.

When someone discovers a prompt response:

- The original prompt should appear above the drawing.
- They should be able to view the existing response.
- The existing shake-to-create-your-own interaction should remain.
- Shaking should open a blank drawing area for their own interpretation.
- Their response should become a separate new artwork.
- The original response should remain unchanged.

The existing shake instructions and fallback controls should remain unchanged.

### Free drawing bubbles

Free drawing bubbles should continue displaying:

"Draw anything you'd like."

Participants should be able to create something without responding to a specific written prompt.

New drawings should become part of the shared Anonymous collection according to the existing implementation.

### Existing Anonymous interactions

Preserve:

- The existing discovery screen.
- Mystery bubble animations.
- The current seed artworks.
- Existing prompts.
- CONTRIBUTE and PASS interactions.
- Drawing and erasing.
- Zoom behaviour.
- Contribution confirmation screens.
- Existing contribution restrictions.
- Existing version handling.
- The shared Anonymous bubble-pop counter.
- The ability to return to the mode selection screen.
- The current temporary nature of the collection.

Every Anonymous bubble pop should continue contributing to the existing Anonymous counter.

Do not introduce a turn system, participant queue, voting system, or drawing lock into Anonymous Mode.

Multiple participants should continue being able to freely explore and contribute.

## Input, transformation, output

### Collective

Input:

- Participants entering Collective Mode.
- Volunteering to start the drawing.
- Selecting MY TURN.
- Selecting PASS.
- Drawing with a finger inside the circular canvas.
- Selecting a local brush colour.
- Adjusting local brush size through tilt or the slider.
- Using the existing zoom and eraser controls.
- Pressing FINISH.
- Popping ordinary floating bubbles.
- Exploring previous versions.
- Shaking to pop version previews.
- Voting YES or NO.
- Participants entering, leaving, or disconnecting.

Transformation:

- Connected Collective participants are registered using temporary identifiers.
- The starting volunteer is selected.
- Participant numbers and turn order are established.
- The current participant is identified.
- Drawing permissions are restricted to the current participant.
- A shared drawing lock prevents simultaneous drawing.
- A waiting deadline determines when an inactive turn is passed.
- Local drawing settings determine the colour and weight of new strokes.
- Drawing strokes are stored using the existing normalized coordinate system.
- Successful contributions update the shared artwork.
- Updated drawings create version records.
- Completed turns update the turn counter.
- Temporary notifications communicate changes in the turn state.
- The application advances to the next available participant.
- The final artwork is displayed once all turns are complete.
- Votes determine whether another drawing begins.

Output:

- One shared artwork visible across all Collective phones.
- Individual drawing tools that do not interfere with other participants.
- A participant number.
- A participant counter.
- The current participant's number.
- A visible waiting timer.
- Personal turn notifications.
- A shared drawing activity notification.
- Temporary turn completion notifications.
- Existing version history bubbles.
- Existing ordinary floating bubbles.
- The existing collective bubble-pop counter.
- A completed collaborative artwork.
- A moment to appreciate the finished artwork.
- A shared voting interface.
- A new drawing round if the group votes to continue.

### Anonymous

Input:

- Touchscreen interaction.
- Popping mystery bubbles.
- Discovering existing artworks.
- Responding to written prompts.
- Selecting CONTRIBUTE or PASS.
- Drawing with local colour and size settings.
- Tilting to adjust brush size.
- Using the existing zoom and eraser controls.
- Shaking to create an independent prompt response.
- Finishing a contribution.

Transformation:

- Mystery bubbles reveal different types of media.
- Existing collaborative artworks can be developed further.
- Written prompts lead to independent interpretations.
- Free drawing bubbles allow new collaborative artworks to be created.
- Contributions update the existing shared collection.
- Local brush settings determine the appearance of each participant's strokes.
- Bubble pops update the existing shared Anonymous counter.

Output:

- An evolving temporary collection of artworks and prompts.
- Individual interpretations of the same prompts.
- Existing artworks developed through different contributions.
- Local drawing settings.
- The existing mystery bubble discovery experience.
- The existing Anonymous bubble-pop counter.

## How the shared system works

The project should continue using p5.js, JavaScript, and the existing p5-phone Share system.

Current connection:

- Share server: https://p5-phone-share.npuckett.workers.dev
- Room: a1-glade
- App: bubble-pop
- Connection: existing shareSetup() implementation.
- Retention option: existing keep: true configuration.

Do not change the server, room, app, or library version unless a specific technical issue is identified and discussed before making the change.

Do not introduce another server, external database, account system, or storage platform.

### Existing shared namespaces

The internal shared namespaces should remain:

- group
- worldwide

Although the public names are Collective and Anonymous, the existing internal names should remain to preserve compatibility with the current code and shared artwork data.

Do not rename these internal namespaces unnecessarily.

### Collective shared data

Collective should continue storing its existing shared information.

This includes:

- Current artwork strokes.
- Artwork versions.
- Version number.
- Completed turn count.
- Last action.
- Existing shared zoom setting.
- Collective bubble-pop counter.
- Existing session information.

Additional information will be required for the automated turn system.

This should conceptually include:

- Active Collective participants.
- Temporary participant identifiers.
- Participant numbers.
- Participant entry order.
- Current round identifier.
- Current round state.
- Turn queue.
- Current participant identifier.
- Current turn identifier.
- Completed participant turns.
- Current drawing lock.
- Waiting deadline.
- Last completed turn information.
- Turn notification timing.
- Appreciation period timing.
- Voting eligibility.
- Individual votes.
- Voting deadline.
- Final voting result.

The exact data structure should be established after inspecting the current code and available p5-phone Share API.

Avoid introducing duplicate state that could become inconsistent.

For example, derive participant counts and vote totals from their underlying records where possible.

Do not unnecessarily write these derived values into multiple shared locations.

### Anonymous shared data

The existing Anonymous shared data should remain unchanged wherever possible.

This includes:

- Artwork collection.
- Artwork identifiers.
- Drawing strokes.
- Artwork versions.
- Existing written prompts.
- Independent prompt responses.
- Existing artwork history.
- Existing bubble-pop counter.

Do not introduce Collective participant information, turn queues, locks, or votes into the Anonymous artwork collection.

### Local data

The following information should remain local to each participant's phone:

- Selected brush colour in Collective.
- Selected brush size in Collective.
- Selected brush colour in Anonymous.
- Selected brush size in Anonymous.
- Current unfinished drawing strokes.
- Current unfinished stroke.
- Eraser state.
- Brush-size adjustment activation.
- Tilt baseline.
- First-time brush instruction state.
- Temporary internal participant identity where appropriate.
- Individual bubble positions.
- Individual pop animations.
- Individual version previews.
- Existing Anonymous discovery state.
- Existing mode selection state.

These local interactions should not unnecessarily update the shared room.

Local settings can exist as ordinary JavaScript variables or local tool-state objects.

Do not introduce browser local storage as part of this development phase.

### Local settings and shared artwork

Brush colour and size should not be synchronized as active tool settings.

However, each completed stroke must still contain:

- Its points.
- Its colour.
- Its brush weight.
- Any other existing stroke information.

When the completed artwork is shared, everyone should see the same colours and stroke weights.

Local brush settings must not affect the appearance of already completed strokes.

Changing a participant's selected brush size should not resize previously drawn strokes.

Changing their selected colour should not recolour previous artwork.

### Participant presence

Inspect the available p5-phone Share participant tracking examples and documentation.

Determine:

- How connected participants are identified.
- How participant counts are obtained.
- Whether join and leave events are available.
- Whether participant-specific metadata can be shared.
- Whether a participant's current mode can be tracked.
- Whether participant identifiers remain stable during reconnection.
- How disconnected or inactive participants are detected.
- How the system behaves when the last participant leaves.

Use the existing presence functionality where possible.

If the Share system only tracks room connections, create a separate lightweight Collective registration mechanism using the available shared participant information.

Only introduce a heartbeat or additional inactivity mechanism if existing participant presence is insufficient.

Do not add unnecessary frequent shared-state writes.

The participant counter should be used during testing to confirm that the queue matches actual Collective participation.

### Round states

The automated Collective experience should use clearly defined round states.

Conceptually:

1. Waiting for a starting volunteer.
2. Waiting for the current participant to begin.
3. Current participant drawing.
4. Turn completion notification.
5. Finished artwork appreciation.
6. Voting.
7. Finished drawing retained.
8. Preparing another round.

Only actions appropriate to the current state should be accepted.

For example:

- Participants cannot draw while voting.
- Participants cannot vote while someone is drawing.
- A second volunteer cannot replace the accepted starting participant.
- A completed turn cannot be submitted again.
- A finished round cannot advance to another participant.
- A previous round's timer cannot affect a new round.

The actual state names can be finalized during implementation.

### Synchronization and conflict handling

The automated turn system must be tested carefully because shared-state synchronization can involve delays and conflicting updates.

Reliable participant counting does not automatically guarantee that shared state updates are atomic.

The available Share functionality should be verified before deciding how turn transitions and vote results are written.

Where possible:

- Use stable participant identifiers.
- Use unique round and turn identifiers.
- Validate the current state before accepting an action.
- Prevent duplicate FINISH and PASS actions.
- Prevent duplicate votes.
- Use shared deadlines rather than unrelated local countdowns.
- Confirm ownership before allowing a participant to draw.
- Confirm the current round before applying a transition.
- Ignore stale notifications and timers.
- Keep the artwork and turn transitions consistent.

If needed, establish one temporary participant as the coordinator for shared queue transitions.

This should happen internally and should not introduce a visible host role or require someone to facilitate the experience.

If a coordinator disconnects, another eligible participant should be able to continue managing the shared state.

The exact coordination mechanism must be based on the actual Share API.

Do not claim that the turn system is completely protected against simultaneous writes until it has been tested.

If the existing server cannot reliably support a particular automated interaction, explain the limitation before introducing a more complicated solution.

The working drawing-lock version should remain available as a fallback.

### Retention and temporary sessions

Bubble Pop remains a temporary creative ecosystem.

Do not introduce permanent artwork storage during this development phase.

The current seed artwork files should remain unchanged.

The existing room retention configuration should remain unchanged.

The actual behaviour of the Share room when participants disconnect or return should be verified.

The application must be able to recover from stale Collective participants, locks, timers, and voting states without accidentally erasing Anonymous artwork.

Do not reset the entire shared room to begin another Collective drawing.

Only reset the appropriate Collective round information.

## Limits

- Use the latest working version of sketch.js as the starting point.
- Preserve the existing working prototype.
- Do not rebuild the application from scratch.
- Do not redesign the opening screen.
- Keep the names Collective and Anonymous.
- Preserve the existing internal group and worldwide namespaces.
- Preserve the existing Share server, room, and app.
- Keep one public GitHub Pages link.
- Do not introduce separate group rooms.
- Do not add an account or username system.
- Keep brush colours local.
- Keep brush sizes local.
- Preserve existing zoom behaviour.
- Preserve normalized drawing coordinates.
- Do not introduce panning.
- Preserve the existing drawing palette.
- Preserve the existing eraser.
- Preserve the existing tilt interaction.
- Add only the confirmed first-time tilt instructional pop-up.
- Do not change the existing shake instructions.
- Do not change the shake thresholds unless separately requested.
- Preserve the existing floating bubble animations.
- Preserve the existing version history interactions.
- Preserve the existing bubble-pop counters.
- Do not add an automated turn system to Anonymous.
- Do not redesign Anonymous Mode.
- Do not change the existing written prompts.
- Do not replace or remove the existing seed artworks.
- Do not change the existing Anonymous contribution rules.
- Do not add a drawing time limit after a participant begins drawing.
- Do not introduce personal "you're up next" notifications.
- Do not add confirmation buttons to timed turn completion notifications.
- Do not automatically begin another round without a vote.
- Do not clear the finished artwork before participants have had a chance to appreciate it.
- Do not introduce Priority 3 revisions.
- Do not add sound effects.
- Do not add a colour wheel.
- Do not add local storage.
- Do not add image uploads.
- Do not add intentional sabotage interactions.
- Do not introduce unrelated features.
- Keep the existing visual identity.
- Keep the code understandable and commented.
- Do not unnecessarily remove or shorten working code.
- Work through development one step at a time.
- Test each step before continuing.
- Provide complete copy-and-pasteable code directly in the chat.
- Explain what was changed and what needs to be tested.
- Do not provide only partial patches unless I specifically ask for them.
- Do not commit, upload, or modify GitHub on my behalf.
- I will manually copy, paste, test, and upload all code.

## How I will check it

### On my laptop

- The opening screen displays correctly.
- Collective and Anonymous remain accessible.
- The existing Share connection works.
- The existing drawings appear correctly.
- The browser console does not display new errors.
- The drawing palette appears correctly.
- Brush colour can be selected.
- Brush size can be adjusted manually.
- Zoom controls behave as before.
- Existing artwork version previews work.
- Existing floating bubbles work.
- Existing counters remain visible.
- The first-time tilt instructional pop-up displays correctly.
- The GOT IT button dismisses the pop-up.
- Buttons behind the instructional pop-up cannot be accidentally pressed.
- The Collective participant counter appears correctly.
- The turn notification layout is readable.
- The turn completion message appears and disappears correctly.
- The waiting timer is readable.
- The final appreciation screen displays the finished artwork.
- The voting controls and counters appear correctly.
- The interface remains responsive at different screen sizes.

### On two phones

#### Local drawing tools

- Select different brush colours on each phone.
- Confirm that changing one colour does not affect the other phone.
- Select different brush sizes on each phone.
- Confirm that changing one brush size does not affect the other phone.
- Adjust brush size using tilt.
- Confirm that the other phone's brush size does not change.
- Adjust brush size using the slider.
- Confirm that local brush size remains independent.
- Confirm that the correct stroke colours and sizes appear in shared artwork.
- Confirm that existing zoom behaviour remains unchanged.
- Repeat these tests in both Collective and Anonymous.

#### Instructional pop-up

- Open the brush-size interaction for the first time.
- Confirm that the instruction appears.
- Press GOT IT.
- Confirm that the existing tilt adjustment works.
- Close and reopen brush-size adjustment.
- Confirm that the instruction does not appear again.
- Switch between Collective and Anonymous.
- Confirm that the instruction does not repeat during the same application session.
- Confirm that another phone's instruction state remains independent.
- Test with motion permissions denied.
- Confirm that the manual brush-size slider still works.

#### Collective drawing lock

- Begin a drawing on Phone A.
- Confirm that Phone B displays "someone is drawing right now".
- Confirm that Phone B cannot start drawing.
- Confirm that Phone B cannot pass another participant's turn.
- Confirm that Phone B can still pop waiting bubbles.
- Confirm that Phone B can still explore previous versions.
- Finish the drawing on Phone A.
- Confirm that the artwork updates correctly.
- Confirm that the drawing lock releases.
- Attempt nearly simultaneous MY TURN actions.
- Confirm that only the correct participant can draw.
- Test repeated FINISH and PASS inputs.
- Confirm that the turn counter increases only once per completed turn.

### On three or more phones

#### Participant queue

- Connect multiple phones to Collective.
- Confirm that the participant counter matches the actual group.
- Have one participant volunteer to start.
- Confirm that the volunteer becomes Player 1.
- Confirm that everyone else receives a unique number.
- Confirm that all phones agree on the turn order.
- Confirm that only the current participant can begin.
- Confirm that a waiting participant cannot bypass the queue.
- Confirm that no separate "you're up next" notification appears for waiting participants.

#### Turn transitions

- Complete a drawing contribution.
- Confirm that the artwork updates across all phones.
- Confirm that the artwork version increases.
- Confirm that the completed turn count increases.
- Confirm that the turn completion notification appears.
- Confirm that the notification remains for approximately four seconds.
- Confirm that it disappears automatically.
- Confirm that the next participant receives the personal turn notification.
- Confirm that the waiting timer begins after the completion notification.
- Confirm that the turn notification remains until MY TURN, PASS, or timer expiry.
- Confirm that pressing MY TURN stops the timer.
- Confirm that drawing can continue beyond 30 seconds once started.

#### Passing and inactivity

- Have the current participant press PASS.
- Confirm that the completed turn count increases.
- Confirm that no new artwork version is created.
- Confirm that the next participant is selected.
- Allow another participant's waiting timer to expire.
- Confirm that their turn is passed automatically.
- Confirm that the queue advances only once.
- Confirm that an expired timer cannot interrupt the next participant.

#### Late participants

- Begin a round with several participants.
- Connect another phone halfway through the drawing.
- Confirm that the participant counter updates.
- Confirm that the new participant is added to the end of the queue.
- Confirm that their number does not conflict with an existing participant.
- Confirm that the current participant is not interrupted.
- Confirm that the new participant eventually receives a turn.

#### Leaving and reconnecting

- Have a waiting participant switch to Anonymous.
- Confirm that the Collective queue and counter update.
- Confirm that Anonymous users are not counted as Collective participants.
- Disconnect a participant before their turn.
- Confirm that their position is skipped.
- Disconnect the current participant before they begin drawing.
- Confirm that the queue advances safely.
- Disconnect a participant while they are drawing.
- Confirm that the drawing lock eventually releases.
- Confirm that the previous shared artwork remains intact.
- Reconnect a participant.
- Confirm that they can rejoin without duplicate registrations.
- Test whether the system can recover if the participant coordinating transitions disconnects.

#### Completing a drawing

- Allow every participant to contribute or pass.
- Confirm that the application recognizes when everyone is finished.
- Confirm that the turn order does not automatically repeat.
- Confirm that everyone sees the same finished artwork.
- Confirm that drawing controls are disabled.
- Confirm that the artwork remains clearly visible.
- Confirm that the appreciation period occurs before voting.
- Confirm that no unnecessary pop-up covers the final drawing.

#### Voting

- Confirm that YES and NO appear after the appreciation period.
- Confirm that vote counters update across all phones.
- Confirm that each participant can only submit one vote.
- Confirm that rapid repeated presses do not create duplicate votes.
- Confirm that the voting result is consistent across phones.
- Test a YES majority.
- Confirm that only one new round begins.
- Confirm that the previous drawing is reset at the correct time.
- Confirm that the next drawing allows a new volunteer.
- Test a NO majority.
- Confirm that the finished artwork remains visible.
- Test a tied vote.
- Confirm that the artwork remains finished.
- Test participants who do not vote.
- Confirm that voting does not remain open indefinitely.
- Test someone disconnecting during voting.
- Confirm that voting eligibility remains consistent.
- Test someone joining during voting.
- Confirm that they do not unexpectedly change the active voting group.

### Final regression testing

Test every existing interaction again after the automated turn system is completed.

#### Collective

- Existing drawing tools.
- Local brush colour and size.
- Existing zoom.
- Existing eraser.
- Shared drawing contributions.
- Version history.
- Version preview animations.
- Shake-to-pop interaction.
- Ordinary floating bubbles.
- Collective bubble-pop counter.
- Mode switching.
- Participant queue.
- Drawing lock.
- Waiting timer.
- Completion notifications.
- Final artwork appreciation.
- Voting.
- New rounds.

#### Anonymous

- Existing seed artworks load.
- Mystery bubbles flow across the screen.
- Every mystery bubble displays a question mark.
- Existing collaborative artworks can be opened.
- Existing collaborative artworks can be contributed to.
- Written prompts appear correctly.
- Independent prompt responses remain separate.
- Shaking opens the appropriate blank drawing canvas.
- Free drawing bubbles work.
- CONTRIBUTE and PASS work.
- Local drawing colours work.
- Local brush sizes work.
- Existing zoom works.
- Existing eraser works.
- Existing contribution confirmation screens appear.
- The Anonymous counter updates.
- Switching modes does not erase the Anonymous collection.

### Group-size testing

Where possible, test with a group close to the intended exhibition size.

Test approximately two to ten connected participants.

Record:

- Actual number of connected phones.
- Number of participants displayed in the Collective queue.
- Whether all phones agree on the current participant.
- Whether the correct person receives each turn.
- Whether anyone is incorrectly blocked.
- Whether inactive participants are passed correctly.
- Whether completed artwork updates consistently.
- Whether the voting result is consistent.
- Whether repeated rounds remain functional.
- Whether the Anonymous collection remains unaffected.

Record any synchronization limitations rather than claiming that the system is fully reliable without testing.

## Current implementation

The current Bubble Pop prototype already includes two functional modes, Collective and Anonymous.

The existing implementation includes:

- Responsive phone-sized canvas.
- Existing mode selection screen.
- Initial mode selection confirmation.
- Motion permission handling.
- Shared p5-phone connection.
- Shared circular drawing area.
- Finger drawing.
- Existing eight-colour palette.
- Adjustable brush size.
- Tilt-based brush-size adjustment.
- Manual brush-size slider.
- Eraser.
- Zoom controls.
- Existing MY TURN, FINISH, and PASS interactions.
- Shared artwork version counter.
- Shared turn counter.
- Floating waiting bubbles.
- Bubble-pop animations.
- Collective version history bubbles.
- Expanded version previews.
- Shake-to-pop interactions.
- Separate Collective and Anonymous counters.
- Existing Anonymous seed artworks.
- Written prompts.
- Floating mystery bubbles.
- Collaborative artwork contributions.
- Independent prompt responses.
- Free drawing bubbles.
- Existing contribution confirmation screens.
- Mode switching.

A local brush-colour fix and Collective drawing-lock implementation were previously developed.

Before making changes, inspect the latest actual sketch.js to establish whether these changes have already been incorporated.

Do not assume that previously generated code has been uploaded.

If the latest version already contains these features, preserve and test them.

If it does not, implement them according to this plan.

The current repository should be treated as the source of truth for the working implementation once the latest code has been confirmed.

The latest code should not be replaced by an older prototype or reconstructed from the previous development plan.

## Changes and next steps

### Priority 1 — Technical functionality

- Make brush colours local in both modes.
- Make brush sizes local in both modes.
- Preserve existing zoom behaviour.
- Implement or verify the Collective drawing lock.
- Display "someone is drawing right now" while another participant is drawing.
- Prevent multiple participants from drawing simultaneously.
- Add reliable Collective participant tracking.
- Add a Collective participant counter.
- Automatically assign participant numbers.
- Establish a turn order after someone volunteers to start.
- Add personal turn notifications.
- Add a visible 30-second waiting timer.
- Automatically pass inactive turns.
- Add temporary turn completion notifications.
- Handle participants joining and leaving.
- Introduce a completed drawing state.
- Add an uninterrupted appreciation period.
- Add a shared majority voting system.
- Allow another drawing round when the group votes YES.
- Retain the finished artwork when the group does not continue.
- Continue testing synchronization between multiple phones.

### Priority 2 — Interaction clarity

- Add the first-time brush-size instructional pop-up.
- Add the GOT IT confirmation button.
- Preserve manual brush-size adjustment.
- Preserve the existing tilt interaction.
- Preserve the existing shake instructions.
- Make the new turn information readable and understandable.
- Keep waiting, drawing, completion, and voting states visually distinguishable.
- Ensure new instructions match the existing Bubble Pop aesthetic.
- Avoid unnecessary notifications.

### Priority 3 — Excluded revisions

The following revisions will not be implemented:

- Bubble-pop sound effects.
- Colour wheel.
- Local storage.
- Importing saved drawings from participants' phones.
- Intentional sabotage interactions.
- Additional media types.
- Additional Anonymous features.
- Major visual redesigns.

## Steps

Development should happen one step at a time.

After each step, provide the complete updated sketch.js directly in the chat, explain the specific changes, and provide a short testing checklist.

I will manually copy and paste the code into GitHub and test it before moving on.

Do not begin the next step until I have confirmed the results of the current step.

If a step introduces an issue, resolve it before continuing.

Keep a working version available before introducing the next feature.

### Step 1 — Inspect and establish the current working code

Read the latest:

- sketch.js
- index.html
- plan.md
- AGENTS.md, if present
- Relevant p5-phone Share documentation and examples.

Establish which features already exist.

Confirm whether the local brush-colour fix has been implemented.

Confirm whether the Collective drawing lock has been implemented.

Identify how brush settings are currently read and updated.

Identify the existing drawing, finish, pass, and mode-switching functions.

Identify how participant presence is supported by the current Share library.

Identify which data is shared and which data is local.

Preserve the existing working prototype.

Do not make unrelated code changes.

Testing:

- Confirm that the current prototype still works.
- Confirm that both modes can be entered.
- Confirm that the existing Share connection works.
- Record any existing errors or limitations.
- Establish the current participant tracking capabilities.

Completion requirement:

The latest working code is understood and available as a stable starting point.

### Step 2 — Make drawing colours and sizes local

Inspect all references to brush colour and brush size.

Ensure both settings are local in Collective and Anonymous.

Update the drawing tool access functions where necessary.

Ensure that palette selection indicators use local colour values.

Ensure that brush-size controls use local size values.

Ensure that tilt only changes the local participant's brush size.

Ensure that stroke creation still records the selected colour and weight.

Preserve existing zoom behaviour.

Do not alter the existing artwork data structure.

Do not change the visual interface.

Testing:

- Test different colours on two phones.
- Test different brush sizes on two phones.
- Test manual size adjustment.
- Test tilt adjustment.
- Confirm that completed strokes synchronize correctly.
- Confirm that zoom behaves as before.
- Repeat in both modes.

Completion requirement:

Neither brush colour nor brush size changes another participant's active drawing tools.

### Step 3 — Verify or implement the Collective drawing lock

Inspect the previously developed drawing lock if present.

Ensure only one participant can actively draw.

Ensure other participants cannot use MY TURN or PASS while a lock is active.

Add or verify the message:

"someone is drawing right now"

Ensure the drawing lock releases correctly after FINISH.

Handle disconnected participants without permanently blocking the group.

Preserve existing waiting bubbles and version previews.

Testing:

- Test with two phones.
- Attempt simultaneous drawing.
- Confirm that the message appears on the waiting phone.
- Confirm that it does not appear on the drawing phone.
- Finish the drawing.
- Confirm that the lock releases.
- Disconnect the drawing participant.
- Confirm that the application can recover.

Completion requirement:

Collective supports reliable single-participant drawing with a visible activity notification.

This version should remain available as a stable fallback before adding automated turns.

### Step 4 — Add the first-time tilt instructional pop-up

Add the instructional message to the existing brush-size interaction.

Add the GOT IT button.

Ensure the instruction state is local.

Ensure the message only appears once per application session.

Preserve motion permission handling.

Preserve manual slider adjustment.

Do not change shake interactions.

Testing:

- Open the brush-size control for the first time.
- Dismiss the instruction.
- Test tilt adjustment.
- Open the control again.
- Confirm that the instruction does not repeat.
- Switch modes.
- Confirm that the instruction does not repeat.
- Confirm that the pop-up does not trigger underlying drawing or buttons.
- Test with motion permissions unavailable.

Completion requirement:

Participants receive clear first-time instructions without changing the existing drawing interaction.

### Step 5 — Establish Collective participant tracking

Inspect the available p5-phone Share participant information.

Register active Collective participants using temporary identifiers.

Distinguish Collective participants from Anonymous participants.

Add the participant counter.

Handle mode switching.

Handle participants joining and leaving.

Prevent duplicate registrations.

Do not implement the full automated turn order until participant tracking has been verified.

Testing:

- Connect two or more phones.
- Compare the displayed participant count with the actual count.
- Switch one phone to Anonymous.
- Confirm that the counter decreases.
- Return to Collective.
- Confirm that the counter increases.
- Disconnect and reconnect a phone.
- Confirm that stale participants do not remain indefinitely.
- Verify consistency across phones.

Completion requirement:

The application can reliably distinguish and count active Collective participants.

### Step 6 — Add automatic participant numbering and turn order

Add the starting volunteer interaction.

Display:

"who wants to start?"

Add the I'LL START button.

Accept one starting volunteer.

Assign the volunteer as Participant 1.

Assign remaining participants numbers based on their order of entry.

Store the turn sequence in shared state.

Display each participant's own number.

Display the current participant's number.

Restrict MY TURN and PASS to the current participant.

Integrate the queue with the existing drawing lock.

Do not automatically repeat the queue when everyone has finished.

Testing:

- Test with at least three phones.
- Have someone volunteer.
- Confirm that everyone receives a unique number.
- Confirm that the volunteer goes first.
- Confirm that only the correct participant can draw.
- Confirm that PASS advances to the next participant.
- Attempt to volunteer simultaneously from two phones.
- Confirm that only one starting participant is accepted.

Completion requirement:

Collective assigns and follows its own turn order without manual facilitation.

### Step 7 — Add turn notifications and waiting timer

Add the personal turn message:

"it's your turn!"

"press MY TURN to begin."

Keep the message visible until the participant starts, passes, or the timer expires.

Add the visible 30-second countdown.

Stop the countdown when the participant starts drawing.

Automatically pass inactive turns.

Add the shared turn completion notification.

Display the completed turn and the next participant.

Use an approximately four-second notification duration.

Do not add a confirmation button.

Do not start the next participant's timer until the notification ends.

Do not introduce separate "you're up next" messages for waiting participants.

Testing:

- Complete several consecutive turns.
- Confirm that the correct phone receives the personal notification.
- Confirm that starting the turn dismisses the notification.
- Confirm that the countdown stops.
- Continue drawing for more than 30 seconds.
- Confirm that the drawing is not interrupted.
- Pass a turn.
- Confirm that the correct notification appears.
- Allow a timer to expire.
- Confirm that exactly one turn is passed.
- Confirm that the completion notification disappears automatically.

Completion requirement:

Participants can understand and follow the entire turn system without outside instructions.

### Step 8 — Handle late participants and disconnected participants

Allow late participants to join the end of the existing queue.

Keep existing participant numbers stable.

Remove unavailable participants from future turns.

Handle someone switching to Anonymous.

Handle someone disconnecting before their turn.

Handle someone disconnecting while drawing.

Handle participants returning to Collective.

Ensure stale timers and locks cannot advance an unrelated turn.

Ensure the participant counter remains accurate.

Testing:

- Join during an active drawing.
- Leave before an assigned turn.
- Leave during an active turn.
- Switch modes.
- Disconnect and reconnect.
- Confirm that the artwork remains intact.
- Confirm that the remaining participants can continue.
- Confirm that no duplicate participant numbers appear.

Completion requirement:

The automated turn system continues functioning as participants enter and leave.

### Step 9 — Add drawing completion and appreciation

Detect when every eligible participant has completed or passed their turn.

Transition to a finished drawing state.

Disable drawing actions.

Display:

"drawing is finished!"

Keep the completed artwork visible.

Add the proposed 10-second appreciation period.

Do not immediately begin another drawing.

Do not display voting controls until the appreciation period ends.

Testing:

- Complete a full turn sequence.
- Confirm that the drawing stops accepting contributions.
- Confirm that the queue does not repeat automatically.
- Confirm that everyone sees the final artwork.
- Confirm that the appreciation period lasts the intended duration.
- Confirm that no intrusive notification obscures the completed artwork.
- Test a round containing passed turns.
- Test a round where every participant passes.

Completion requirement:

Every Collective drawing has a clear ending and a moment for participants to appreciate their work.

### Step 10 — Add the next-round voting system

After the appreciation period, display:

"drawing is finished!"

"start another round?"

Add YES and NO buttons.

Display shared vote counters.

Restrict each eligible participant to one vote.

Synchronize voting results.

Handle participants leaving during voting.

Prevent late arrivals from changing the current voting group.

Apply the majority rule.

Use the proposed 30-second voting deadline.

Keep the completed artwork if no YES majority is reached.

If YES receives a majority:

- Finalize the vote.
- Begin a new Collective round.
- Reset the appropriate drawing-specific information.
- Keep the participating group.
- Allow a new starting volunteer.

If NO wins or the vote does not reach a YES majority:

- Keep the completed artwork.
- Keep drawing actions unavailable.
- Allow participants to return to the mode selection screen.

Do not modify Anonymous data.

Testing:

- Test a YES majority.
- Test a NO majority.
- Test a tied vote.
- Test incomplete voting.
- Test repeated vote presses.
- Test participants disconnecting during voting.
- Confirm that all phones agree on the result.
- Confirm that another round begins only once.
- Confirm that a new volunteer can start the next drawing.
- Confirm that Anonymous artwork remains unchanged.

Completion requirement:

Collective can end a drawing and allow the group to decide together whether to begin another.

### Step 11 — Test the complete experience

Test the entire Collective experience from beginning to end.

Test:

- Entering Collective.
- Participant counting.
- Volunteering.
- Automatic participant numbering.
- Receiving a turn.
- Waiting.
- Starting a drawing.
- Passing.
- Timer expiry.
- Drawing lock.
- Completing a contribution.
- Artwork synchronization.
- Version history.
- Turn completion notifications.
- Late participants.
- Disconnected participants.
- Completed artwork appreciation.
- Voting.
- Beginning another round.
- Ending without another round.

Then test Anonymous Mode in its entirety.

Ensure the revisions have not interfered with its existing functionality.

Test local drawing tools in both modes.

Test the tilt instruction in both modes.

Test the existing motion permissions.

Check for console errors.

Check shared-state consistency across multiple phones.

Do not introduce new features during this step.

Completion requirement:

The complete experience is functional and the previously working interactions remain intact.

### Step 12 — Final presentation preparation

Confirm the final GitHub Pages link.

Confirm that the QR code leads to the correct prototype.

Ensure the latest stable code has been manually uploaded.

Confirm that the intended number of participants can use the experience.

Confirm that the application is understandable without manual turn assignment.

Check that the participant counter helps identify connection issues.

Check that the new notifications and voting interface remain visually consistent with Bubble Pop.

Record the final implemented revisions.

Document any remaining technical limitations.

Document features that were intentionally left unchanged.

Do not add last-minute features that could destabilize the working experience.

The final version should prioritize reliability, clarity, and the existing creative concept.

## Public Horizon

Bubble Pop explores how phones can become spaces for creative communication outside of conventional messaging and social media.

The project creates a temporary creative ecosystem where participants can discover something created by someone else, contribute to it, and leave something behind for another person.

Collective explores a structured approach to collaboration. Individual contributions gradually develop into one shared creative outcome.

Anonymous explores a more open approach to collaboration. Participants independently discover and contribute to an evolving collection of artworks and prompts.

Playtest 2 demonstrated that both approaches offer different experiences.

Participants appreciated the freedom and creative direction provided by Anonymous, while Collective encouraged them to consider how their individual decisions would affect the other participants and the finished artwork.

The automated turn system further develops Collective as a self-guided experience that can function without someone manually organizing the group.

The final appreciation period provides a moment where participants can collectively recognize what they have created before deciding whether to begin again.

The voting interaction makes continuing the experience another collaborative decision.

Although the playtest revealed other possible directions for the project, including playful sabotage and additional creative tools, this final development phase focuses on refining the existing interactions rather than expanding the project unnecessarily.

Bubble Pop does not need to become a permanent or large-scale online platform.

Its temporary nature is part of its identity.

Ultimately, Bubble Pop explores how something small created by one person can become something different through the contributions, interpretations, and discoveries of others.
