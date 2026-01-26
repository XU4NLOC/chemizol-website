import { Link } from "react-router-dom";
import { ArrowRight, Home, ChevronRight } from "lucide-react";

export function SunCarePage() {
	return (
		<div>
			{/* Breadcrumb */}
			<section className="bg-gray-50 py-4 border-b border-gray-200">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex items-center gap-2 text-sm text-gray-600">
						<Link
							to="/"
							className="hover:text-blue-600 transition-colors flex items-center gap-1"
						>
							<Home size={16} />
							Home
						</Link>
						<ChevronRight size={16} />
						<Link
							to="/personal-care"
							className="hover:text-blue-600 transition-colors"
						>
							Personal Care
						</Link>
						<ChevronRight size={16} />
						<span className="text-gray-900 font-medium">
							Sun Care
						</span>
					</div>
				</div>
			</section>

			{/* Hero Banner */}
			<section className="relative bg-gray-900 py-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="inline-block">
						<h1 className="text-4xl md:text-5xl text-white bg-blue-600 px-8 py-4 inline-block">
							SUN CARE
						</h1>
					</div>
				</div>
			</section>

			{/* Introduction Section */}
			<section className="py-16 md:py-20 bg-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="max-w-5xl mx-auto">
						<p className="text-lg text-gray-700 leading-relaxed mb-12">
							<strong>Chemizol Biotech</strong> delivers
							cutting-edge ingredient solutions designed to meet
							the evolving demands of sun care formulations. We
							understand the challenges formulators face in
							balancing broad-spectrum protection, sensory appeal,
							photostability, and regulatory compliance. Our sun
							care portfolio combines high-performance UV filters,
							stabilizing systems, and functional ingredients that
							enhance efficacy, improve texture, and support
							long-lasting protection. Whether developing a
							lightweight daily SPF, a water-resistant beach
							formula, or an advanced after-sun treatment, our
							ingredients are engineered to optimize formulation
							flexibility, enhance skin feel, and deliver reliable
							protection across diverse skin types and
							environmental conditions.
						</p>

						<h2 className="text-3xl md:text-4xl text-gray-900 mb-10">
							Our Ingredients
						</h2>

						<div className="space-y-10">
							{/* Viscosity Index Improvers */}
							<div>
								<h3 className="text-2xl text-blue-600 mb-3">
									Viscosity Index Improvers
								</h3>
								<p className="text-lg text-gray-600 italic leading-relaxed mb-3">
									PATON VII series of OCP (Olefin Copolymers)
									are highly effective polymeric additives
									designed to enhance the
									viscosity-temperature characteristics of
									automotive and industrial lubricants. These
									advanced viscosity modifiers provide
									superior viscosity control across a wide
									temperature range, ensuring optimal flow
									properties during cold starts while
									maintaining adequate film strength at
									elevated operating temperatures.
								</p>
								<p className="text-lg text-gray-600 italic leading-relaxed">
									With excellent shear stability,
									low-temperature fluidity, and compatibility
									with a broad range of base oils and additive
									packages, PATON VII enhances lubricant
									performance, extends oil drain intervals,
									and supports fuel economy objectives. It is
									ideally suited for passenger car motor oils
									(PCMO), heavy-duty diesel engine oils
									(HDEO), automatic transmission fluids (ATF),
									hydraulic fluids, and gear oils, delivering
									reliable performance and formulation
									versatility across diverse applications.
								</p>
							</div>

							{/* Phosphorus & Sulfur Agents (ZDDP) */}
							<div>
								<h3 className="text-2xl text-blue-600 mb-3">
									Phosphorus & Sulfur Agents (ZDDP)
								</h3>
								<p className="text-lg text-gray-600 italic leading-relaxed">
									Zinc dialkyldithiophosphates (ZDDP) are
									versatile multifunctional additives that
									deliver exceptional anti-wear, antioxidant,
									and corrosion protection in lubricant
									formulations. By forming protective
									tribofilms on metal surfaces under boundary
									lubrication conditions, ZDDP significantly
									reduces wear and extends component life in
									engines, gearboxes, and hydraulic systems.
									Its antioxidant properties inhibit oil
									degradation, while its corrosion-inhibiting
									function protects critical metal components
									from acidic and moisture-induced damage.
									Widely used across automotive and industrial
									lubricants, ZDDP remains a cornerstone
									additive for ensuring long-term performance
									and equipment reliability.
								</p>
							</div>

							{/* Sulfur Agents */}
							<div>
								<h3 className="text-2xl text-blue-600 mb-3">
									Sulfur Agents
								</h3>
								<p className="text-lg text-gray-600 italic leading-relaxed">
									Sulfur-based additives are essential extreme
									pressure (EP) agents that provide robust
									protection under high-load, high-temperature
									operating conditions. They function by
									chemically reacting with metal surfaces to
									form protective sulfide layers, preventing
									metal-to-metal contact, scuffing, and
									seizure. Sulfur agents are particularly
									effective in gear oils, metalworking fluids,
									and industrial lubricants where extreme
									pressures and temperatures are encountered.
									Their ability to enhance load-carrying
									capacity and prevent surface damage makes
									them indispensable in demanding industrial
									and automotive applications.
								</p>
							</div>

							{/* Friction Modifier (FM) */}
							<div>
								<h3 className="text-2xl text-blue-600 mb-3">
									Friction Modifier (FM)
								</h3>
								<p className="text-lg text-gray-600 italic leading-relaxed">
									Friction modifiers are specialized additives
									designed to optimize friction
									characteristics and improve energy
									efficiency in lubricant systems. By forming
									molecular films on metal surfaces, they
									reduce friction under boundary and mixed
									lubrication regimes, contributing to fuel
									economy, smoother operation, and reduced
									wear. Friction modifiers are widely used in
									engine oils, transmission fluids, and
									driveline lubricants, where they support
									emissions reduction, enhance drivability,
									and extend component service life. Their
									ability to balance friction reduction with
									wear protection makes them critical for
									modern, high-efficiency lubricant
									formulations.
								</p>
							</div>

							{/* Anti-Wear (AW) */}
							<div>
								<h3 className="text-2xl text-blue-600 mb-3">
									Anti-Wear (AW)
								</h3>
								<p className="text-lg text-gray-600 italic leading-relaxed">
									Anti-wear additives are essential for
									protecting metal surfaces from wear under
									moderate load and boundary lubrication
									conditions. They function by forming
									protective chemical films that minimize
									direct metal contact, reducing friction and
									wear. Common AW agents include
									phosphorus-based compounds, which are highly
									effective in hydraulic fluids, engine oils,
									and industrial lubricants. By extending
									equipment life and maintaining system
									efficiency, anti-wear additives play a vital
									role in ensuring reliable performance across
									a wide range of mechanical systems.
								</p>
							</div>

							{/* Extreme Pressure (EP) */}
							<div>
								<h3 className="text-2xl text-blue-600 mb-3">
									Extreme Pressure (EP)
								</h3>
								<p className="text-lg text-gray-600 italic leading-relaxed">
									Extreme pressure additives are designed to
									protect metal surfaces under severe
									operating conditions, including high loads,
									shock loading, and elevated temperatures. EP
									agents work by chemically reacting with
									metal surfaces to form protective films that
									prevent welding, scuffing, and catastrophic
									failure. They are essential in gear oils,
									metalworking fluids, and industrial
									lubricants, where extreme mechanical stress
									is common. By enhancing load-carrying
									capacity and preventing surface damage, EP
									additives ensure reliable performance and
									extended equipment life in the most
									demanding applications.
								</p>
							</div>

							{/* Antifoam Agents */}
							<div>
								<h3 className="text-2xl text-blue-600 mb-3">
									Antifoam Agents
								</h3>
								<p className="text-lg text-gray-600 italic leading-relaxed">
									Antifoam agents are critical for controlling
									foam formation and maintaining system
									efficiency in lubricants and hydraulic
									fluids. Excessive foam can lead to reduced
									lubrication, cavitation, and operational
									inefficiencies. Antifoam additives,
									typically silicone-based or organic
									polymers, work by reducing surface tension
									and destabilizing foam bubbles, ensuring
									rapid foam collapse and preventing
									foam-related issues. They are essential for
									hydraulic systems, gear oils, and engine
									lubricants, where consistent fluid
									performance and system reliability are
									paramount.
								</p>
							</div>

							{/* Demulsifier Agents */}
							<div>
								<h3 className="text-2xl text-blue-600 mb-3">
									Demulsifier Agents
								</h3>
								<p className="text-lg text-gray-600 italic leading-relaxed">
									Demulsifier agents are specialized additives
									designed to promote the rapid separation of
									water from lubricating oils. Water
									contamination can lead to rust, corrosion,
									and reduced lubricant performance.
									Demulsifiers work by destabilizing oil-water
									emulsions, allowing water to separate
									quickly and be drained from the system. They
									are particularly important in industrial
									lubricants, turbine oils, and hydraulic
									fluids, where water ingress is common. By
									enhancing water separation and maintaining
									oil integrity, demulsifiers protect
									equipment and extend lubricant service life.
								</p>
							</div>

							{/* Base Stocks - OPTINOL 1400 (PIBs) */}
							<div>
								<h3 className="text-2xl text-blue-600 mb-3">
									Base Stocks - OPTINOL 1400 (PIBs)
								</h3>
								<p className="text-lg text-gray-600 italic leading-relaxed">
									OPTINOL 1400 is a high-performance
									polyisobutylene (PIB) base stock designed
									for use in synthetic lubricants and
									specialty formulations. PIBs offer excellent
									viscosity stability, low volatility, and
									outstanding shear stability, making them
									ideal for high-performance applications such
									as two-stroke engine oils, greases, and fuel
									additives. OPTINOL 1400 provides superior
									lubricity, thermal stability, and
									compatibility with a wide range of
									additives, enabling formulators to develop
									advanced lubricants that deliver exceptional
									performance, reliability, and environmental
									compatibility.
								</p>
							</div>

							{/* Base Stocks - SYNTEC PAO */}
							<div>
								<h3 className="text-2xl text-gray-600 mb-3">
									Base Stocks - SYNTEC PAO
								</h3>
								<p className="text-lg text-gray-600 italic leading-relaxed">
									SYNTEC PAO (Polyalphaolefin) is a premium
									synthetic base stock engineered to deliver
									superior performance in high-demand
									lubricant applications. PAOs offer
									exceptional thermal and oxidative stability,
									excellent low-temperature fluidity, high
									viscosity index, and low volatility, making
									them ideal for automotive engine oils,
									industrial lubricants, and aerospace
									applications. SYNTEC PAO provides enhanced
									wear protection, extended drain intervals,
									and improved fuel economy, while its
									compatibility with mineral oils and
									additives ensures formulation flexibility.
									It is the preferred choice for formulators
									seeking to develop next-generation
									lubricants that meet stringent performance
									and environmental standards.
								</p>
							</div>
						</div>

						<p className="text-lg text-gray-700 leading-relaxed mt-12">
							Please{" "}
							<Link
								to="/contact"
								className="text-blue-600 hover:text-blue-700 underline"
							>
								contact
							</Link>{" "}
							to Chemizol representative for datasheets and other
							specification information
						</p>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-20 md:py-28 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<h2 className="text-4xl md:text-5xl mb-6">
						Ready to Advance Your Sun Care Formulations?
					</h2>
					<p className="text-xl text-blue-100 mb-10 leading-relaxed">
						Contact our team to discover innovative sun care
						ingredients that deliver superior protection and
						exceptional sensory experiences.
					</p>
					<Link
						to="/contact"
						className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-xl text-lg"
					>
						Contact Us Today
						<ArrowRight size={20} />
					</Link>
				</div>
			</section>
		</div>
	);
}
