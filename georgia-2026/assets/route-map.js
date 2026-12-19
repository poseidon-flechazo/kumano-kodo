(() => {
  const map = document.querySelector("[data-route-map]");
  const canvas = map.querySelector("canvas");
  const photos = map.querySelector(".map-photos");
  const context = canvas.getContext("2d");
  if (!context) return;

  const city = { name: "第比利斯", coordinates: [44.808, 41.715] };
  const airport = { name: "第比利斯机场", coordinates: [44.955, 41.669] };
  const cave = { name: "克瓦雷利酒窖", coordinates: [45.834, 41.936] };
  const sighnaghi = { name: "西格纳吉老城与城墙", coordinates: [45.921, 41.619] };
  const bodbe = { name: "博德贝修道院", coordinates: [45.933, 41.607] };
  const jvari = { name: "十字修道院", coordinates: [44.733, 41.838] };
  const cathedral = { name: "生命之柱主教座堂", coordinates: [44.721, 41.842] };
  const aragvi = { name: "阿拉格维河与库拉河汇流", coordinates: [44.729, 41.840] };
  const zhinvali = { name: "日因瓦利水库", coordinates: [44.765, 42.146] };
  const ananuri = { name: "阿纳努里要塞", coordinates: [44.704, 42.164] };
  const gudauri = { name: "俄格友谊纪念碑", coordinates: [44.453, 42.492] };
  const kazbegi = { name: "卡兹别克", coordinates: [44.642, 42.657] };
  const gergeti = { name: "格格蒂圣三一教堂", coordinates: [44.620, 42.663] };
  const sno = { name: "斯诺城堡", coordinates: [44.638, 42.606] };
  const didgori = { name: "圣剑山", coordinates: [44.508, 41.761] };
  const chronicle = { name: "第比利斯海与编年史纪念碑", label: "第比利斯海 / 编年史纪念碑", coordinates: [44.811, 41.771] };
  const funicular = { name: "登山缆车下站", coordinates: [44.791, 41.694] };
  const bagrati = { name: "巴格拉特主教座堂", coordinates: [42.704, 42.277] };
  const batumi = { name: "巴统海边", coordinates: [41.632, 41.653] };
  const argo = { name: "阿尔戈缆车山顶站", coordinates: [41.656, 41.626] };
  const gori = { name: "哥里堡垒", coordinates: [44.108, 41.988] };

  const stopPhotos = new Map([
    [city, ["第比利斯", "tbilisi-dusk"]],
    [airport, ["第比利斯机场", "tbs-terminal"]],
    [cave, ["克瓦雷利酒窖", "khareba-1"]],
    [sighnaghi, ["西格纳吉老城", "sighnaghi"]],
    [bodbe, ["博德贝修道院", "bodbe"]],
    [jvari, ["十字修道院", "jvari-church"]],
    [cathedral, ["生命之柱教堂", "svetitskhoveli"]],
    [aragvi, ["阿拉格维河", "jvari"]],
    [zhinvali, ["日因瓦利水库", "zhinvali"]],
    [ananuri, ["阿纳努里要塞", "ananuri"]],
    [gudauri, ["俄格友谊碑", "gudauri"]],
    [kazbegi, ["卡兹别克", "kazbegi-town"]],
    [gergeti, ["格格蒂教堂", "../gergeti.jpg"]],
    [sno, ["斯诺城堡", "sno"]],
    [didgori, ["圣剑山", "didgori-memorial"]],
    [chronicle, ["纪念碑眺望", "tbilisi-sea"]],
    [funicular, ["缆车下站", "funicular-station"]],
    [bagrati, ["巴格拉特教堂", "bagrati-day"]],
    [batumi, ["巴统海边", "batumi-boulevard"]],
    [argo, ["阿尔戈缆车", "argo-2"]],
    [gori, ["哥里堡垒", "gori-gate"]],
  ]);

  // The intermediate waypoints give the schematic routes their geographic shape.
  const mountainRoad = [
    [44.757, 42.066], zhinvali, ananuri, [44.688, 42.348], [44.496, 42.429], gudauri,
    [44.456, 42.54], [44.574, 42.574], [44.625, 42.602],
  ];
  const westRoad = [
    city, [44.721, 41.873], [44.583, 41.91], [44.402, 41.937],
    [44.15, 42.024], [44, 42.035], [43.593, 41.998], [43.394, 42.08], [43.034, 42.115],
  ];
  const coastRoad = [[42.568, 42.226], [42.336, 42.167], [41.895, 42.192], [41.773, 41.851]];

  const routes = {
    1: { color: "#625e72", path: [airport, city], stops: [airport, city], offset: [0, 3] },
    2: {
      color: "#9b3e35",
      path: [city, [45.15, 41.769], [45.47, 41.849], [45.63, 41.991], cave,
        [45.861, 41.812], bodbe, sighnaghi, [45.65, 41.62], [45.361, 41.701], city],
      stops: [city, cave, bodbe, sighnaghi, city],
      offset: [0, 0],
    },
    3: {
      color: "#235f72",
      path: [city, [44.771, 41.798], jvari, cathedral, ...mountainRoad, kazbegi],
      stops: [city, jvari, cathedral, aragvi, zhinvali, ananuri, gudauri, kazbegi, gergeti],
      offset: [4, 0],
    },
    4: {
      color: "#7a4d84",
      path: [kazbegi, sno, ...mountainRoad.slice().reverse(),
        [44.694, 41.875], [44.604, 41.806], didgori, [44.69, 41.813], chronicle, city, funicular],
      stops: [kazbegi, sno, didgori, chronicle, city, funicular],
      offset: [-4, 0],
    },
    5: {
      color: "#805524",
      path: [...westRoad, bagrati, ...coastRoad, [41.767, 41.683], argo, batumi],
      stops: [city, bagrati, argo, batumi],
      offset: [0, -4],
    },
    6: {
      color: "#39705c",
      path: [batumi, ...coastRoad.slice().reverse(), [42.735, 42.186], [43.034, 42.115],
        ...westRoad.slice(5, -1).reverse(), [44.061, 42.017], gori,
        ...westRoad.slice(0, 5).reverse()],
      stops: [batumi, gori, city],
      offset: [0, 4],
    },
    7: { color: "#54443e", path: [city, airport], stops: [city, airport], offset: [0, -3] },
  };

  const overviewStops = [batumi, bagrati, gori, kazbegi, city, cave, sighnaghi, gergeti, sno, gudauri,
    zhinvali, ananuri, cathedral, jvari, didgori, chronicle, funicular, airport, bodbe, argo];
  const compactOverviewLabels = new Set([batumi, bagrati, gori, kazbegi, city, cave, sighnaghi,
    gergeti, gudauri, ananuri, didgori, airport, bodbe, argo]);
  const buttons = [...map.querySelectorAll("[data-map-day]")];
  const detail = map.querySelector("[data-map-details]");
  const stopList = map.querySelector("[data-map-stops]");
  const dayLink = map.querySelector("[data-map-itinerary]");
  const base = new Image();
  const baseBounds = [38.75, 39.5, 48.75, 45.5];
  const viewBounds = [41.22, 41.38, 46.24, 42.97];
  const longitudeScale = Math.cos(42 * Math.PI / 180);
  let selected = "all";
  let photoCards = [];

  function drawRoute(points, color, width, arrowCount) {
    context.beginPath();
    points.forEach(([x, y], index) => {
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.lineJoin = "round";
    context.lineCap = "round";
    context.strokeStyle = "#fffdf3";
    context.lineWidth = width + 2;
    context.stroke();
    context.strokeStyle = color;
    context.lineWidth = width;
    context.stroke();

    const segments = points.slice(1).map(([x, y], index) => {
      const [startX, startY] = points[index];
      return { startX, startY, dx: x - startX, dy: y - startY, length: Math.hypot(x - startX, y - startY) };
    }).filter(segment => segment.length > 0);
    const total = segments.reduce((length, segment) => length + segment.length, 0);
    for (let arrow = 1; arrow <= arrowCount; arrow++) {
      let remaining = total * arrow / (arrowCount + 1);
      for (const segment of segments) {
        if (remaining <= segment.length) {
          context.save();
          context.translate(segment.startX + segment.dx * remaining / segment.length,
            segment.startY + segment.dy * remaining / segment.length);
          context.rotate(Math.atan2(segment.dy, segment.dx));
          context.beginPath();
          context.moveTo(-4, -3.5);
          context.lineTo(3, 0);
          context.lineTo(-4, 3.5);
          context.strokeStyle = "white";
          context.lineWidth = 1.5;
          context.stroke();
          context.restore();
          break;
        }
        remaining -= segment.length;
      }
    }
  }

  function drawLabels(stops, highlighted, color, project, width, height, labelFilter) {
    const pins = stops.map(stop => ({ stop, point: project(stop.coordinates) }));
    const occupied = pins.map(({ point: [x, y] }) => [x - 5, y - 5, x + 5, y + 5]);
    pins.forEach(({ stop, point: [x, y] }) => {
      const markerColor = highlighted.has(stop) ? color : "#6d7267";
      context.beginPath();
      context.arc(x, y, 3.6, 0, 2 * Math.PI);
      context.fillStyle = markerColor;
      context.fill();
      context.strokeStyle = "#fffdf3";
      context.lineWidth = 1.5;
      context.stroke();
    });

    context.textBaseline = "middle";
    pins.forEach(({ stop, point: [x, y] }) => {
      if (labelFilter && !labelFilter.has(stop)) return;
      const active = highlighted.has(stop);
      const label = stop.label ?? stop.name;
      context.font = active ? "650 12px system-ui, sans-serif" : "500 11px system-ui, sans-serif";
      const textWidth = context.measureText(label).width;
      const rightSide = x + textWidth + 10 < width;
      const nearX = rightSide ? x + 8 : x - textWidth - 8;
      const farX = rightSide ? x - textWidth - 8 : x + 8;
      const labelPoints = [[nearX, y], [farX, y]];
      for (const distance of [13, 25, 39, 54, 70, 88, 108]) {
        for (const row of [y - distance, y + distance]) {
          const centerX = Math.max(6, Math.min(width - textWidth - 6, x - textWidth / 2));
          labelPoints.push([nearX, row], [farX, row], [centerX, row]);
        }
      }
      for (const [labelX, labelY] of labelPoints) {
        const box = [labelX - 2, labelY - 7, labelX + textWidth + 2, labelY + 7];
        const outside = box[0] < 4 || box[1] < 4 || box[2] > width - 4 || box[3] > height - 4;
        const overlaps = occupied.some(([left, top, right, bottom]) =>
          box[0] < right && box[2] > left && box[1] < bottom && box[3] > top);
        if (outside || overlaps) continue;
        if (Math.abs(labelY - y) >= 13) {
          const edgeX = Math.max(labelX - 2, Math.min(labelX + textWidth + 2, x));
          const edgeY = labelY + (labelY < y ? 6 : -6);
          context.beginPath();
          context.moveTo(x, y + (labelY < y ? -4 : 4));
          context.lineTo(edgeX, edgeY);
          context.strokeStyle = active ? color : "#6d7267";
          context.lineWidth = 0.75;
          context.stroke();
        }
        context.lineWidth = 3;
        context.strokeStyle = "#fbf7e9";
        context.strokeText(label, labelX, labelY);
        context.fillStyle = active ? "#242b24" : "#54594f";
        context.fillText(label, labelX, labelY);
        occupied.push(box);
        break;
      }
    });
  }

  function showPhotos(route) {
    photoCards = [...new Set(route?.stops ?? [])].map(stop => {
      const [label, asset] = stopPhotos.get(stop);
      const filename = asset.startsWith("../") ? asset.slice(3) : "photos/" + asset + ".webp";
      const link = document.createElement("a");
      link.className = "map-photo";
      link.href = "assets/" + filename;
      link.title = stop.name;
      link.setAttribute("aria-label", "查看照片 · " + link.title);
      link.style.setProperty("--photo-color", route.color);
      const img = document.createElement("img");
      img.src = link.href;
      img.alt = "";
      img.decoding = "async";
      const caption = document.createElement("span");
      caption.textContent = label;
      link.append(img, caption);
      return { stop, link };
    });
    photos.replaceChildren(...photoCards.map(({ link }) => link));
    photos.hidden = !route;
  }

  function positionPhotos(project, width, height, color) {
    const cardWidth = width < 390 ? 73 : width < 650 ? 90 : 116;
    const cardHeight = width < 390 ? 51 : width < 650 ? 63 : 78;
    const inset = 6;
    const pins = photoCards.map(({ stop }) => project(stop.coordinates));
    const occupied = pins.map(([x, y]) => [x - 6, y - 6, x + 6, y + 6]);
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const maxLeft = width - cardWidth - inset;
    const maxTop = height - cardHeight - inset;

    photoCards.forEach(({ link }, index) => {
      const [x, y] = pins[index];
      let placement;
      for (let top = inset; top <= maxTop; top += 4) {
        for (let left = inset; left <= maxLeft; left += 4) {
          const right = left + cardWidth;
          const bottom = top + cardHeight;
          const overlaps = occupied.some(([l, t, r, b]) =>
            left < r && right > l && top < b && bottom > t);
          if (overlaps) continue;
          const edgeX = clamp(x, left, right);
          const edgeY = clamp(y, top, bottom);
          const centerOffset = Math.hypot(left + cardWidth / 2 - x, top + cardHeight / 2 - y);
          const score = Math.hypot(edgeX - x, edgeY - y) + centerOffset * .45;
          if (!placement || score < placement.score) placement = { left, top, edgeX, edgeY, score };
        }
      }
      if (!placement) {
        link.hidden = true;
        return;
      }
      const { left, top, edgeX, edgeY } = placement;
      occupied.push([left - 4, top - 4, left + cardWidth + 4, top + cardHeight + 4]);
      link.hidden = false;
      Object.assign(link.style, {
        left: left + "px", top: top + "px", width: cardWidth + "px", height: cardHeight + "px",
      });
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(edgeX, edgeY);
      context.strokeStyle = "#fffdf3";
      context.lineWidth = 3;
      context.stroke();
      context.strokeStyle = color;
      context.lineWidth = 1.1;
      context.stroke();
    });
  }

  function draw() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const activeRoute = routes[selected];
    const [west, south, east, north] = viewBounds;
    const scale = Math.min(
      (width - 48) / ((east - west) * longitudeScale),
      (height - 48) / (north - south),
    );
    const center = [(west + east) / 2, (north + south) / 2];
    const project = ([longitude, latitude]) => [
      width / 2 + (longitude - center[0]) * longitudeScale * scale,
      height / 2 - (latitude - center[1]) * scale,
    ];

    context.fillStyle = "#e3e1d5";
    context.fillRect(0, 0, width, height);
    if (base.complete && base.naturalWidth) {
      const [baseWest, baseSouth, baseEast, baseNorth] = baseBounds;
      const [baseX, baseY] = project([baseWest, baseNorth]);
      const [endX, endY] = project([baseEast, baseSouth]);
      context.drawImage(base, baseX, baseY, endX - baseX, endY - baseY);
    }

    context.font = "italic 13px system-ui, sans-serif";
    context.textBaseline = "alphabetic";
    context.fillStyle = "#526d68";
    const [seaX, seaY] = project([41.13, 42.12]);
    context.fillText("黑海", Math.max(12, seaX), seaY);
    const [mountainX, mountainY] = project([42.9, 43.12]);
    context.fillStyle = "#605f54";
    context.fillText("大高加索山脉", mountainX, mountainY);

    const allRoutes = Object.values(routes);
    const visibleRoutes = activeRoute ? [...allRoutes.filter(route => route !== activeRoute), activeRoute] : allRoutes;
    visibleRoutes.forEach(route => {
      const [offsetX, offsetY] = route.offset;
      const points = route.path.map(point => {
        const [x, y] = project(point.coordinates ?? point);
        return [x + offsetX, y + offsetY];
      });
      const faded = activeRoute && route !== activeRoute;
      context.globalAlpha = faded ? 0.25 : 1;
      const arrowCount = points.length > 3 ? 2 : 1;
      drawRoute(points, route.color, route === activeRoute ? 4 : 3, faded ? 0 : arrowCount);
    });
    context.globalAlpha = 1;

    const highlighted = new Set(activeRoute?.stops ?? overviewStops);
    const labelStops = activeRoute ? [...highlighted] : overviewStops;
    const labelFilter = activeRoute ? new Set() : width < 530 ? compactOverviewLabels : null;
    if (activeRoute) positionPhotos(project, width, height, activeRoute.color);
    drawLabels(labelStops, highlighted, activeRoute?.color ?? "#293b35", project, width, height, labelFilter);
  }

  function selectDay(day) {
    selected = day;
    const route = routes[day];
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.mapDay === day)));
    detail.hidden = !route;
    if (route) {
      stopList.textContent = route.stops.map(stop => stop.name).join(" → ");
      dayLink.href = "#day-" + day;
      canvas.setAttribute("aria-label", "Day " + day + " 路线，" + stopList.textContent);
    } else {
      canvas.setAttribute("aria-label", "格鲁吉亚全程路线图。东到卡赫季，北到卡兹别克，西经库塔伊西和哥里连接巴统。");
    }
    showPhotos(route);
    draw();
  }

  buttons.forEach(button => {
    const day = button.dataset.mapDay;
    if (routes[day]) button.style.setProperty("--day-color", routes[day].color);
    button.addEventListener("click", () => selectDay(day));
  });
  base.addEventListener("load", draw);
  base.src = "assets/georgia-basemap.png";
  map.hidden = false;
  selectDay("all");
  new ResizeObserver(draw).observe(canvas);
})();
