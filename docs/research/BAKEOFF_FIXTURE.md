# Bake-off fixture specification

## Text
تَخَيَّلْ أَنَّ نِظَامًا ذَكِيًّا يَفْهَمُ العربيةَ وEnglish و123، ثم يُحَرِّكُها بدقّةٍ!

## Timeline
- 0.0–4.8s scene A: title + icon + card + line draw + counter.
- 4.8–10.0s scene B: network nodes + camera move + RTL subtitle.
- transition: 0.4s, RTL-aware.
- cue [[cue:network]] must trigger the first network pulse at the matching word timestamp.

## Required outputs
- MP4 1080x1920 30fps H.264/AAC.
- timeline.json with word timings and cue.
- subtitles.srt.
- reference screenshots for Arabic/RTL.
- renderer metrics JSON.
