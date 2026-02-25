import PageHeader from '@/components/PageHeader'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import Link from 'next/link'

export default function TermsPage() {
  return (
    <Container>
      <section className="flex justify-center pb-20 md:mx-24 md:pb-28 xl:mx-64">
        <div className="max-w-[760px]">
          <PageHeader title="Terms of Use" />

          <Typography variant="bodyMd" className="text-gray-400">
            Last Revised: February 10, 2026
          </Typography>

          <Typography variant="bodyMd" className="mt-10 text-gray-300">
            The terms and conditions in this Agreement govern your access to and use of the services
            provided by Empwr Global Sdn. Bhd. (MyCoID / Company No. 1296651-U) of Common Ground,
            Java One, G.016, Java One, The Square, 72A, Jln Profesor Diraja Ungku Aziz, Seksyen 13,
            46200 Petaling Jaya, Selangor (&quot;Our&quot;, &quot;Us&quot;, or &quot;We&quot;), in
            Malaysia and any other part of the world in jurisdictions where this website, online
            commerce platforms, tools or mobile applications are made available.
          </Typography>

          <Typography variant="bodyMd" className="mt-6 text-gray-300">
            By accessing and/or using the Portal, you are indicating that you have read, understood
            and agreed to be bound by the terms and conditions herein. If you do not agree with
            these terms, do not use this Portal.
          </Typography>

          <Typography variant="bodyMd" className="mt-6 text-gray-300">
            If you are an individual, you must be at least 18 years of age, or a legal age as
            specified by the laws of Malaysia from time to time, to access, use the Portal. We
            reserve responsibility for not entered categories and violating rules while in place.
          </Typography>

          <div className="mt-12 space-y-12">
            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Changes to the Site or Terms
              </Typography>

              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                You shall advise us promptly should you find the following purposes:
              </Typography>

              <ul className="mt-2 list-disc pl-5 text-gray-300">
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    To read and use sponsored broadcasted content tools.
                  </Typography>
                </li>
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    To support our business by feedback you send to us.
                  </Typography>
                </li>
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    To improve our website content based on user interest.
                  </Typography>
                </li>
              </ul>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Site License, Site Content
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                License: Subject to these terms, we grant you a non-transferable, non-exclusive,
                revocable, limited license to use and access the Site strictly for your own
                personal, non-commercial use. Unauthorized access and use of the Site or the Content
                is a breach of these terms and may be a violation of law.
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                Site Content: Unless specified otherwise in the terms, all materials, files, videos
                or other content listed or displayed on the Site are provided as-is and may not be
                copied, reproduced, distributed, transmitted, displayed, or sold without prior
                written permission.
              </Typography>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                User Conduct Prohibited Activities
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                You agree that you shall not post, publish, submit or otherwise disseminate through
                the Site any content or other information:
              </Typography>

              <ul className="mt-2 list-disc pl-5 text-gray-300">
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    That violates any law or rights of any third party, including intellectual
                    property rights.
                  </Typography>
                </li>
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    That is abusive, threatening, defamatory, obscene, hateful, discriminatory, or
                    otherwise harmful.
                  </Typography>
                </li>
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    That contains viruses, malicious code, spam, or any disruptive or harmful files.
                  </Typography>
                </li>
              </ul>

              <Typography variant="bodyMd" className="mt-5 text-gray-300">
                In addition to the foregoing, you agree not to:
              </Typography>

              <ul className="mt-2 list-disc pl-5 text-gray-300">
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    Harvest, collect or misuse user data from the Site without consent.
                  </Typography>
                </li>
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    Use bots, scripts or other automated means to access or use the Site.
                  </Typography>
                </li>
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    Attempt to interfere with the Site&apos;s operation, integrity, or security.
                  </Typography>
                </li>
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    Reverse engineer, decompile or disassemble any software or code used on the
                    Site.
                  </Typography>
                </li>
              </ul>

              <Typography variant="bodyMd" className="mt-5 text-gray-300">
                We reserve the right to suspend account activity in violation of these terms and
                cooperate with any investigation by lawful authorities.
              </Typography>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Third Party Links
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                The Site may contain links to third party websites and services (collectively,
                &quot;Third Party Links&quot;). Third Party Links are provided for your convenience
                only and are not owned or controlled by us. You acknowledge and agree that we are
                not responsible for their content, policies, or practices and that your use of Third
                Party Links is at your own risk.
              </Typography>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Copyright and Trademark Information
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                All Empwr Global Sdn. Bhd. trademarks, logos and content are owned by Empwr. Any use
                of these marks or content without prior written consent is prohibited.
              </Typography>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Privacy
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                Certain information collected from your use of this Site is subject to our Privacy
                Policy. Please refer to the Privacy Policy for details on information collection,
                use and retention.
              </Typography>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Modifications
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                We may revise these terms at any time by updating this page. Continued use of the
                Site after changes are posted constitutes your acceptance of the revised terms.
              </Typography>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Miscellaneous
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                These terms constitute the entire agreement between you and us regarding the Site
                and supersede any prior agreements. If any provision is found unenforceable, the
                remaining provisions remain in full force and effect.
              </Typography>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Contact Us
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                If you have any questions regarding these Terms of Use, please contact our Data
                Protection representative at Empwr Global Sdn. Bhd.
              </Typography>

              <Typography variant="bodyMd" className="mt-6 text-gray-300">
                Email:{' '}
                <Link
                  href="mailto:connect@empwr.asia"
                  className="text-primary underline underline-offset-2"
                >
                  connect@empwr.asia
                </Link>
              </Typography>

              <Typography variant="bodyMd" className="mt-6 text-gray-300">
                Common Ground Jaya One
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                G.016, Java One, The Square, 72A, Jln Profesor Diraja Ungku Aziz, Seksyen 13, 46200
                Petaling Jaya, Selangor
              </Typography>
            </div>
          </div>
        </div>
      </section>
    </Container>
  )
}
