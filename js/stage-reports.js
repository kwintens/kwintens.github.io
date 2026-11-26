(function () {
  const reportSets = {
    tsc: {
      folder: "../media/Stageverslagen/TSC-Securty-Stageverslagen",
      weeks: 17,
      prefix: "",
      missingDays: {
        6: [4],
        17: [3, 4, 5]
      }
    },
    alertis: {
      folder: "../media/Stageverslagen/Alertis-Stageverslagen",
      weeks: 3,
      prefix: "werkpostfiche-"
    }
  };

  document.querySelectorAll(".stage-reports[data-report-set]").forEach(function (root) {
    const reportSet = reportSets[root.dataset.reportSet];

    if (!reportSet) {
      root.textContent = "Voor deze stage zijn geen verslagen ingesteld.";
      return;
    }

    const weeks = document.createDocumentFragment();

    for (let week = 1; week <= reportSet.weeks; week += 1) {
      const weekDetails = document.createElement("details");
      weekDetails.className = "stage-report-week";
      weekDetails.open = week === 1;

      const summary = document.createElement("summary");
      summary.textContent = "Week " + week;

      const days = document.createElement("ul");
      days.className = "stage-report-days";

      for (let day = 1; day <= 5; day += 1) {
        const missingDays = reportSet.missingDays && reportSet.missingDays[week];
        if (missingDays && missingDays.indexOf(day) !== -1) {
          continue;
        }

        const item = document.createElement("li");
        const link = document.createElement("a");
        const fileName = reportSet.prefix + "dag-" + day + ".pdf";
        link.href = reportSet.folder + "/week" + week + "/" + fileName;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "Dag " + day + " · PDF";
        link.setAttribute("aria-label", "Open stageverslag week " + week + ", dag " + day + " als PDF");

        item.appendChild(link);
        days.appendChild(item);
      }

      weekDetails.append(summary, days);
      weeks.appendChild(weekDetails);
    }

    root.replaceChildren(weeks);
  });
})();
