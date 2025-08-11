
## Notes on task

During testing I was checking this on localhost/dashboard - I've not configured the landing page at all, so if you have a blank page, that's the path.

Since I was instructed to use ~30 minutes on the task there's a fair few things left unfinished. It's my first time setting up an Angular project from scratch so I spent some time on that prior to actually starting the clock. I was unable to copy or export the icons from the figma file so I had them emailed over to me, some were missing so I have substituted the ones in the header as best I could. 

With more time I would have tried to colour match more exactly - I couldn't get the exact colour for the store icon or the bubble beneath it from Figma so I approximated for the bubble. I didn't create a green version of the store icon so it stays as the original grey. I didn't set the icons up as links and I'm missing some assets in the header. Probably I could have substitued in some logos on either end and probably a placeholder menu dropdown from one of them.

I spent some time trying to set up the table with limited success in the time I spent. The pagination isn't working well, there should be about 200 results rather than 10, I broke the data retrieval when I was adding in pagination as I converted the dataSource to a MatTableDataSource, I suspect it's only getting the first page (10 results) rather than the whole set so that would be up there on my list of things to troubleshoot. Since I'm getting the data from an external API I should really throw in some more data validation and security checks. At the same time that I did that, the displayColumns started throwing issues if I had more than one in there, so that needs troubleshooting as well. I could have probably made it work better with a hardcoded data set but I felt it was important to try and get it working for an API since that's more realistic as a scenario. This was where I lost the majority of my time, I'd say I spent about 5-10 minutes on the rest.

Obviously all the formatting around the table is lacking.

I have no tests whatsoever, which is a massive to do item.

The search bar isn't quite formatted correctly. I think the bar and button don't look the same size, probably due to shading on the button and the left side of the search button shouldn't have any rounding on the edges so it attaches seamlessly to the search bar. All the corners should be more rounded. I've also just realised that I should have put the search inside the same div as the results table.

# Monster16App

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 16.2.16.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.