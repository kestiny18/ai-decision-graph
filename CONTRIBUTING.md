# Suggesting and publishing stories

English · [简体中文](CONTRIBUTING_zh.md)

## Suggest a story

Send the original article URL and your email through the [story suggestion form](https://tally.so/r/Arv8Qe), or open a pull request (PR) in this repository with the original URL. Either way, a sentence about what caught your eye is welcome. Contact details from the form stay in Tally for editorial follow-up.

For a story PR, choose any branch name and title the PR `Add story: <article title>`, for example `Add story: Finding the source of a mysterious beep`. If you include a story file, follow the [development guide](DEVELOPMENT.md#story-files).

## Editorial review and publication

The editor receives form suggestions by email and reviews PR suggestions in the original PR. The editor reads the original account, checks its author and publication date, and applies the same [editorial criteria](https://aidecisiongraph.com/about/) to both routes.

Until approval, a suggestion stays in Tally or in its original PR. For an accepted form suggestion, the editor opens a new PR with the entry. For an accepted PR suggestion, the editor completes the entry in that PR. In both cases, the editor merges the reviewed entry into `main`. The story appears on the site when automatic deployment finishes.

If the editor passes on a story, they try to explain why by email for form submissions or in the original PR for GitHub submissions. Replies depend on the editor’s availability.

## Pull request checks

The **Story submission check** validates the PR title, JSON syntax, required fields, and story IDs. It runs again when you edit the PR title or push a correction.
