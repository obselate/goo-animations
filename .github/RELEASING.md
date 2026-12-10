# Releasing Goo Animations

Releases use the `obselate/goo-animations` GitHub repository and NuGet Trusted Publishing.

Animations stays below 1.0.0. Use patch increments for fixes and small additions. Reserve minor increments for substantial feature batches. Every merged change must be pushed, pass upstream CI, and receive a new release tag.

## First release setup

1. Create the GitHub `release` environment.
2. Set repository variable `NUGET_USER` to the publishing account.
3. Create a NuGet Trusted Publishing policy for owner `obselate`, repository `goo-animations`, workflow `ci.yml`, environment `release`, and package `Goo.Animations`.

## Release

1. Publish any new Goo dependency first.
2. Update `GooAnimationsVersion` in `Directory.Build.props`, dependency versions in `Directory.Packages.props`, `README.md`, and the dated `CHANGELOG.md` entry.
3. Run `dotnet build Goo.Animations.slnx -c Release`, `dotnet test Goo.Animations.slnx -c Release --no-build`, and verify a clean consumer of the packed `.nupkg`.
4. Commit and merge to `main`, then require green CI for that merge commit.
5. Create and push an annotated matching `v<Version>` tag.
6. The tag workflow verifies, publishes through NuGet Trusted Publishing and GitHub Packages, and creates a GitHub release with the package and checksum.
7. Confirm the version on NuGet.org.

Do not move a published tag or reuse a published version. A failed release job may be rerun for the same tag.
