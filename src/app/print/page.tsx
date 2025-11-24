"use client";

import Slide from "@/components/Slide";
import FeatureCard from "@/components/slides/FeatureCard";
import HighlightBox from "@/components/slides/HighlightBox";
import PhaseCard from "@/components/slides/PhaseCard";
import StatCard from "@/components/slides/StatCard";

export default function PrintPage() {
  return (
    <div className="print-slides">
      {/* Slide 1: Cover */}
      <Slide title="NVIDIA Corporation" subtitle="Powering the AI Revolution">
        <div className="flex flex-col items-center gap-8 text-center">
          <p className="text-3xl font-semibold text-zinc-800 dark:text-zinc-200">
            NVIDIA Stock Performance & Analysis
          </p>
          <p className="text-2xl text-zinc-600 dark:text-zinc-400">
            A Leader in GPU Technology & AI Computing
          </p>
          <p className="mt-8 text-xl text-green-600 dark:text-green-400">
            Ticker: NVDA
          </p>
        </div>
      </Slide>

      {/* Slide 2: Company Overview */}
      <Slide title="Company Overview" subtitle="Building the Future of Computing">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <h4 className="mb-3 text-xl font-semibold text-black dark:text-white">
                Founded
              </h4>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                1993
              </p>
              <p className="text-zinc-600 dark:text-zinc-400">
                Co-founded by Jensen Huang, Chris Malachowsky, and Curtis Priem
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <h4 className="mb-3 text-xl font-semibold text-black dark:text-white">
                Headquarters
              </h4>
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                Santa Clara, California
              </p>
              <p className="text-zinc-600 dark:text-zinc-400">
                Silicon Valley, USA
              </p>
            </div>
          </div>
          <HighlightBox variant="gradient-blue">
            <p className="text-xl font-semibold">
              NVIDIA is a leader in GPU technology, deep learning, and AI computing
            </p>
          </HighlightBox>
        </div>
      </Slide>

      {/* Slide 3: Key Business Segments */}
      <Slide title="Business Segments" subtitle="Diversified Revenue Streams">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-3 gap-4">
            <FeatureCard
              color="green"
              title="Data Centers"
              description="AI and cloud computing infrastructure"
            />
            <FeatureCard
              color="blue"
              title="Gaming"
              description="GeForce GPU graphics cards"
            />
            <FeatureCard
              color="purple"
              title="Professional Visualization"
              description="RTX enterprise GPUs"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <FeatureCard
              color="orange"
              title="Automotive"
              description="DRIVE AI autonomous vehicles"
            />
            <FeatureCard
              color="red"
              title="Edge AI"
              description="Jetson edge computing platforms"
            />
          </div>
        </div>
      </Slide>

      {/* Slide 4: Financial Performance */}
      <Slide title="Financial Highlights" subtitle="Strong Growth Trajectory">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-3 gap-4">
            <StatCard
              label="Market Cap"
              value="$3.1T+"
              subtitle="As of 2024"
              variant="gradient"
            />
            <StatCard
              label="Revenue"
              value="$60B+"
              subtitle="FY 2024"
              variant="gradient"
            />
            <StatCard
              label="Data Center"
              value="87%"
              subtitle="Revenue mix"
              variant="gradient"
            />
          </div>
          <div className="rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 p-8 text-center text-white">
            <div className="mb-2 text-4xl font-bold">2,000%+ YoY Growth</div>
            <p className="text-xl">In AI-related segments over past 3 years</p>
          </div>
        </div>
      </Slide>

      {/* Slide 5: Growth Drivers */}
      <Slide title="Growth Drivers" subtitle="Why NVIDIA is Leading">
        <div className="flex flex-col gap-6">
          <PhaseCard
            color="green"
            title="GPU Dominance"
            timeline="Current"
            description="NVIDIA controls ~90% of the AI accelerator market with superior performance and ecosystem"
          />
          <PhaseCard
            color="blue"
            title="AI Revolution"
            timeline="Accelerating"
            description="Explosive demand for AI chips from enterprises, cloud providers, and governments"
          />
          <PhaseCard
            color="purple"
            title="CUDA Ecosystem"
            timeline="Entrenched"
            description="Massive software moat with developers locked into CUDA ecosystem"
          />
        </div>
      </Slide>

      {/* Slide 6: Products & Innovation */}
      <Slide title="Flagship Products" subtitle="Leading-Edge Technology">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-lg border-2 border-green-300 bg-green-50 p-6 dark:border-green-800 dark:bg-green-950">
              <h4 className="mb-2 text-xl font-semibold text-green-900 dark:text-green-100">
                Blackwell GPUs
              </h4>
              <p className="text-green-700 dark:text-green-300">
                Latest generation with up to 240GB memory and superior efficiency
              </p>
            </div>
            <div className="rounded-lg border-2 border-blue-300 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-950">
              <h4 className="mb-2 text-xl font-semibold text-blue-900 dark:text-blue-100">
                CUDA Computing
              </h4>
              <p className="text-blue-700 dark:text-blue-300">
                Parallel computing platform enabling AI model training and inference
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-lg border-2 border-purple-300 bg-purple-50 p-6 dark:border-purple-800 dark:bg-purple-950">
              <h4 className="mb-2 text-xl font-semibold text-purple-900 dark:text-purple-100">
                NVIDIA DGX
              </h4>
              <p className="text-purple-700 dark:text-purple-300">
                AI supercomputers for enterprise deep learning workloads
              </p>
            </div>
            <div className="rounded-lg border-2 border-orange-300 bg-orange-50 p-6 dark:border-orange-800 dark:bg-orange-950">
              <h4 className="mb-2 text-xl font-semibold text-orange-900 dark:text-orange-100">
                GeForce RTX
              </h4>
              <p className="text-orange-700 dark:text-orange-300">
                Consumer gaming and professional graphics GPUs
              </p>
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 7: Market Opportunity */}
      <Slide title="Market Opportunity" subtitle="Massive Addressable Market">
        <div className="flex flex-col gap-6">
          <div className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 p-8 text-center text-white">
            <div className="mb-2 text-6xl font-bold">$1.7T</div>
            <p className="text-2xl">Total Addressable Market by 2030</p>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="rounded-lg bg-blue-100 p-4 dark:bg-blue-900">
              <p className="font-semibold text-blue-900 dark:text-blue-100">
                Data Center: $800B+
              </p>
            </div>
            <div className="rounded-lg bg-green-100 p-4 dark:bg-green-900">
              <p className="font-semibold text-green-900 dark:text-green-100">
                Enterprise AI: $600B+
              </p>
            </div>
            <div className="rounded-lg bg-purple-100 p-4 dark:bg-purple-900">
              <p className="font-semibold text-purple-900 dark:text-purple-100">
                Autonomous Vehicles: $300B+
              </p>
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 8: Competitive Position */}
      <Slide title="Competitive Advantages" subtitle="Sustainable Edge">
        <div className="flex flex-col gap-6">
          <HighlightBox variant="gradient-blue">
            <p className="text-lg font-semibold">
              NVIDIA holds a dominant market position with unmatched performance, software ecosystem, and brand recognition in AI acceleration
            </p>
          </HighlightBox>
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <h4 className="mb-3 text-lg font-semibold text-black dark:text-white">
                Strengths
              </h4>
              <ul className="space-y-2 text-zinc-600 dark:text-zinc-400">
                <li>• Market leadership in AI GPUs</li>
                <li>• Deep software ecosystem (CUDA)</li>
                <li>• Strong partnerships with hyperscalers</li>
                <li>• Innovation at scale</li>
              </ul>
            </div>
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <h4 className="mb-3 text-lg font-semibold text-black dark:text-white">
                Risks
              </h4>
              <ul className="space-y-2 text-zinc-600 dark:text-zinc-400">
                <li>• Competitive chip threats (AMD, Intel)</li>
                <li>• Geopolitical export restrictions</li>
                <li>• High valuation multiples</li>
                <li>• Customer concentration</li>
              </ul>
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 9: Investment Thesis */}
      <Slide title="Investment Thesis" subtitle="Why Investors Are Bullish on NVIDIA">
        <div className="flex flex-col gap-6">
          <FeatureCard
            color="green"
            title="AI Megatrend"
            description="Positioned at the center of the AI revolution with essential infrastructure"
          />
          <FeatureCard
            color="blue"
            title="Secular Growth"
            description="Long-term structural demand for AI chips across all industries"
          />
          <FeatureCard
            color="purple"
            title="Pricing Power"
            description="Ability to command premium prices due to superior performance and no alternatives"
          />
          <FeatureCard
            color="orange"
            title="Multiple Expansion"
            description="Potential for margin expansion and operating leverage as volumes scale"
          />
        </div>
      </Slide>

      {/* Slide 10: Valuation & Outlook */}
      <Slide title="Valuation & Outlook" subtitle="Looking Ahead">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-3 gap-4">
            <StatCard
              label="P/E Ratio"
              value="50-65x"
              subtitle="Premium justified by growth"
            />
            <StatCard
              label="Revenue Growth"
              value="35-40%"
              subtitle="Projected CAGR"
              variant="gradient"
            />
            <StatCard
              label="Target Price"
              value="Bullish"
              subtitle="Analyst consensus"
              variant="dashed"
            />
          </div>
          <HighlightBox variant="gradient-purple">
            <p className="text-lg font-semibold">
              While valuations are elevated, NVIDIA's market position and growth drivers suggest continued upside potential for long-term investors
            </p>
          </HighlightBox>
        </div>
      </Slide>

      {/* Slide 11: Key Takeaways */}
      <Slide title="Key Takeaways" subtitle="Summary of NVIDIA's Story">
        <div className="flex flex-col gap-4">
          <div className="rounded-lg border-l-4 border-green-500 bg-green-50 p-4 dark:bg-green-950">
            <p className="text-lg font-semibold text-green-900 dark:text-green-100">
              NVIDIA is the dominant supplier of AI accelerators with a defensible market position
            </p>
          </div>
          <div className="rounded-lg border-l-4 border-blue-500 bg-blue-50 p-4 dark:bg-blue-950">
            <p className="text-lg font-semibold text-blue-900 dark:text-blue-100">
              Positioned to benefit from the massive AI revolution and digital transformation
            </p>
          </div>
          <div className="rounded-lg border-l-4 border-purple-500 bg-purple-50 p-4 dark:bg-purple-950">
            <p className="text-lg font-semibold text-purple-900 dark:text-purple-100">
              Strong financial performance with significant growth runway ahead
            </p>
          </div>
          <div className="rounded-lg border-l-4 border-orange-500 bg-orange-50 p-4 dark:bg-orange-950">
            <p className="text-lg font-semibold text-orange-900 dark:text-orange-100">
              Key risks include competition, geopolitics, and valuation levels
            </p>
          </div>
        </div>
      </Slide>

      {/* Slide 12: Conclusion */}
      <Slide title="Conclusion" subtitle="NVIDIA: A Stock Worth Watching">
        <div className="flex flex-col gap-8">
          <div className="rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 p-8 text-center text-white">
            <p className="mb-2 text-2xl">The Future of Computing</p>
            <div className="text-5xl font-bold">NVIDIA's Leadership</div>
            <p className="mt-2 text-xl">Powering the AI Era</p>
          </div>
          <HighlightBox variant="gray">
            <p className="text-lg">
              As artificial intelligence reshapes industries and computing architecture, NVIDIA remains the essential infrastructure company enabling this transformation. Whether viewed as a momentum trade or a structural growth story, NVIDIA deserves a place in understanding modern technology and markets.
            </p>
          </HighlightBox>
        </div>
      </Slide>

      <style jsx global>{`
        @media print {
          .print-slides > div:not(:last-child) {
            page-break-after: always;
            page-break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
}
