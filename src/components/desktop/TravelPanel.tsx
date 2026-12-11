import { useState } from "react";
import cityPhotos from "@/data/travel-photos.json";

const travelRegions = ["All", "Asia", "Europe"] as const;
const travelGroups = [
	["Austria", "Europe", ["Vienna"]],
	["Hungary", "Europe", ["Budapest"]],
	["Belgium", "Europe", ["Antwerp", "Ghent", "Bruges", "Brussels"]],
	["France", "Europe", ["Paris", "Grenoble", "Lyon", "French Alps", "Rouen", "Étretat", "Strasbourg", "Colmar", "Annecy", "Aussois", "Chambéry", "Chamonix", "Aix-les-Bains"]],
	["Italy", "Europe", ["Rome", "Milan", "Como", "Florence", "Pisa"]],
	["Vatican City", "Europe", ["Vatican City"]],
	["Spain", "Europe", ["Barcelona"]],
	["Switzerland", "Europe", ["Geneva"]],
	["Germany", "Europe", ["Düsseldorf", "Berlin", "Cologne"]],
	["Netherlands", "Europe", ["Amsterdam"]],
	["Czechia", "Europe", ["Prague"]],
	["Greece", "Europe", ["Athens", "Santorini"]],
	["Vietnam", "Asia", ["Vietnam"]],
	["Thailand", "Asia", ["Thailand"]],
	["Singapore", "Asia", ["Singapore"]],
	["Myanmar", "Asia", ["Myanmar"]],
	["Malaysia", "Asia", ["Malaysia"]],
	["China", "Asia", ["China"]],
	["Taiwan", "Asia", ["Taiwan"]],
	["South Korea", "Asia", ["South Korea"]],
	["Qatar", "Asia", ["Qatar"]],
] as const;
const photosByCity = new Map(cityPhotos.map((photo) => [photo.subject, photo]));

export default function TravelPanel() {
	const [filter, setFilter] = useState<(typeof travelRegions)[number]>("All");
	return (
		<section className="travel-panel" aria-labelledby="travel-title">
			<div className="travel-heading">
				<h1 id="travel-title">Places I&apos;ve been</h1>
				<div className="travel-filter" aria-label="Filter destinations">
					{travelRegions.map((item) => (
						<button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
							{item}
						</button>
					))}
				</div>
			</div>
			<div className="travel-groups">
				{travelGroups.filter(([, region]) => filter === "All" || filter === region).map(([country, region, cities]) => (
					<section className={cities.length > 1 ? "travel-group multiple" : "travel-group"} key={country}>
						<h2>{country}</h2>
						<div className="destination-grid">
							{cities.map((city) => {
								const photo = photosByCity.get(city);
								const photoPath = photo
									? `/assets/travel/${photo.file}`
									: region === "Asia" ? `/assets/travel/${city.toLowerCase().replaceAll(" ", "-")}.webp` : null;
								return (
									<article className="destination-card" key={city}>
										{photoPath && (
											<div className="destination-photo">
												<img src={photoPath} alt="" loading="lazy" />
											</div>
										)}
										{city !== country && <p>{city}</p>}
									</article>
								);
							})}
						</div>
					</section>
				))}
			</div>
		</section>
	);
}
