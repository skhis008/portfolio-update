import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  RotateCw,
  Send,
  Sparkles
} from 'lucide-react';
import { useClipboard } from '../../hooks/useClipboard';
import { profileData } from '../../data/portfolioData';

const inquiryTopics = [
  { id: 'web', label: 'Backend & AI', subject: 'Diskusi: Pengembangan Backend & AI' },
  { id: 'mobile', label: 'Antarmuka Web', subject: 'Diskusi: Antarmuka Web Modern' },
  { id: 'collab', label: 'Diskusi Santai', subject: 'Diskusi: Kolaborasi & Berbagi Ide' }
];

export const ContactSection: React.FC = () => {
  const { copied, copy } = useClipboard();
  const [selectedTopic, setSelectedTopic] = useState(inquiryTopics[0]);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setCurrentTime(new Intl.DateTimeFormat('id-ID', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mailtoLink = `mailto:${profileData.contact.email}?subject=${encodeURIComponent(
    selectedTopic.subject
  )}&body=${encodeURIComponent(
    `Halo Alif,\n\nSaya ingin berdiskusi mengenai: ${selectedTopic.label}.\n\n[Tuliskan pesan Anda di sini]\n\nSalam hangat,\n`
  )}`;

  return (
    <section
      id="contact"
      className="relative z-20 -mt-1 w-full overflow-hidden py-20 text-[#E2E8F0] select-none sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-5xl space-y-5 px-4 sm:space-y-6 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, type: 'spring', stiffness: 150, damping: 28 }}
          className="space-y-5 rounded-[28px] border border-[#24324D] bg-[#0D1828] p-5 shadow-[0_28px_90px_rgba(0,0,0,0.35)] sm:space-y-6 sm:rounded-[36px] sm:p-9"
        >
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex w-fit items-center gap-2 rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1.5 text-xs font-mono font-black text-[#7DD3FC] sm:text-sm">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>KONTAK</span>
              </div>

              <div className="flex items-center gap-2 rounded-lg border border-[#24324D] bg-[#0B1120] px-2.5 py-1 text-[11px] font-mono font-bold text-[#CBD5E1] sm:px-3 sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                <span>TERBUKA UNTUK KOLABORASI</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="max-w-3xl text-3xl font-black leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
                Mari Membangun Sesuatu <span className="text-[#7DD3FC]">Bersama</span>
              </h2>
              <p className="max-w-2xl text-sm font-medium leading-relaxed text-[#CBD5E1] sm:text-lg">
                Memiliki rencana proyek, atau sekadar ingin berdiskusi seputar web, AI, maupun keamanan? Pilih topik yang sesuai dan kirimkan pesan kepada saya.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-col justify-between space-y-5 rounded-2xl border border-[#24324D] bg-[#0B1120] p-5 sm:rounded-3xl sm:p-6 md:col-span-7"
            >
              <div className="space-y-3.5">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#94A3B8] sm:text-sm">
                  Pilih Topik Diskusi
                </div>

                <div className="flex flex-wrap gap-2">
                  {inquiryTopics.map((topic) => {
                    const isSelected = selectedTopic.id === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-mono font-bold transition-colors cursor-pointer sm:px-4 sm:text-sm ${
                          isSelected
                            ? 'border-[#38BDF8] bg-[#38BDF8] text-[#0B1120]'
                            : 'border-[#24324D] bg-[#101B2C] text-[#CBD5E1] hover:border-[#38BDF8]/60 hover:text-[#E2E8F0]'
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 border-t border-[#24324D] pt-3">
                <div className="flex flex-col gap-2.5 lg:flex-row lg:items-stretch">
                  <div className="flex min-w-0 flex-1 items-start gap-2.5 rounded-xl border border-[#24324D] bg-[#101B2C] p-3 sm:p-4">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]" />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748B]">
                        Email
                      </span>
                      <a
                        href={mailtoLink}
                        className="mt-1 block break-all font-mono text-xs font-bold leading-relaxed text-[#E2E8F0] transition-colors hover:text-[#7DD3FC] sm:text-sm"
                        title="Kirim email"
                      >
                        {profileData.contact.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copy(profileData.contact.email)}
                      className="shrink-0 rounded-lg border border-[#24324D] bg-[#0B1120] p-2 text-[#94A3B8] transition-colors hover:border-[#38BDF8]/60 hover:text-[#7DD3FC] cursor-pointer"
                      title="Salin alamat email"
                      aria-label="Salin alamat email"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[#7DD3FC]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <a
                    href={mailtoLink}
                    className="inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#38BDF8] bg-[#38BDF8] px-4 py-2.5 text-sm font-mono font-black text-[#0B1120] transition-colors hover:bg-[#7DD3FC] cursor-pointer sm:px-5 sm:py-3 lg:w-auto"
                  >
                    <Send className="h-4 w-4 shrink-0" />
                    <span>Kirim Email</span>
                  </a>
                </div>

                {copied && (
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#7DD3FC] sm:text-sm">
                    <Check className="h-3.5 w-3.5" />
                    <span>Alamat email berhasil disalin!</span>
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.16 }}
              style={{ perspective: '800px' }}
              className="min-h-[260px] md:col-span-5"
            >
              <motion.div
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.65, type: 'spring', stiffness: 140, damping: 26 }}
                className="relative h-full w-full"
              >
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="flex h-full w-full flex-col justify-between space-y-4 rounded-2xl border border-[#24324D] bg-[#0B1120] p-5 sm:rounded-3xl sm:p-6"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#24324D] bg-[#101B2C] p-3 sm:p-4">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#94A3B8] sm:text-sm">
                        <Clock className="h-4 w-4 text-[#7DD3FC]" />
                        <span>Waktu Lokal (WIB)</span>
                      </div>
                      <span className="text-sm font-mono font-black tabular-nums text-[#E2E8F0] sm:text-lg">
                        {currentTime || '16:00:00'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 px-1 text-xs font-mono text-[#94A3B8] sm:text-sm">
                      <MapPin className="h-4 w-4 shrink-0 text-[#7DD3FC]" />
                      <span>Indonesia • Siap Kerja Remote &amp; Hibrida</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 border-t border-[#24324D] pt-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#94A3B8] sm:text-xs">
                        Sosial &amp; Profil
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsFlipped(true)}
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#7DD3FC] transition-colors hover:text-[#E2E8F0] cursor-pointer sm:text-sm"
                      >
                        <span>Catatan Singkat</span>
                        <RotateCw className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                      <a
                        href={profileData.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-[#24324D] bg-[#101B2C] p-3 text-xs font-mono font-bold text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/60 hover:text-[#7DD3FC] sm:text-sm"
                      >
                        <div className="flex items-center gap-1.5">
                          <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                          </svg>
                          <span>GitHub</span>
                        </div>
                        <ExternalLink className="h-3 w-3 text-[#64748B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>

                      <a
                        href={profileData.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-[#24324D] bg-[#101B2C] p-3 text-xs font-mono font-bold text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/60 hover:text-[#7DD3FC] sm:text-sm"
                      >
                        <div className="flex items-center gap-1.5">
                          <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                          </svg>
                          <span>LinkedIn</span>
                        </div>
                        <ExternalLink className="h-3 w-3 text-[#64748B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                  className="absolute inset-0 flex flex-col justify-between space-y-4 rounded-2xl border border-[#24324D] bg-[#0B1120] p-5 sm:rounded-3xl sm:p-6"
                >
                  <div className="space-y-2">
                    <span className="flex items-center gap-1.5 text-xs font-mono font-black uppercase text-[#7DD3FC] sm:text-sm">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Catatan Singkat</span>
                    </span>
                    <p className="text-xs font-medium leading-relaxed text-[#CBD5E1] sm:text-sm">
                      Terima kasih telah meluangkan waktu hingga akhir halaman ini. Apabila Anda ingin berdiskusi mengenai proyek, bertukar ide, atau sekadar menyapa, silakan hubungi saya melalui email.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsFlipped(false)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#38BDF8]/40 bg-[#101B2C] px-3 py-2 text-xs font-mono font-black text-[#E2E8F0] transition-colors hover:border-[#38BDF8] hover:text-[#7DD3FC] cursor-pointer sm:text-sm"
                  >
                    <RotateCw className="h-3 w-3" />
                    <span>Kembali ke Kontak</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#24324D] bg-[#0D1828] p-4 text-xs font-mono font-bold text-[#94A3B8] sm:flex-row sm:rounded-[28px] sm:p-6 sm:text-sm"
        >
          <div className="flex flex-col items-center gap-1 text-center text-[#E2E8F0] sm:flex-row sm:gap-2 sm:text-left">
            <div className="flex items-center justify-center gap-1.5">
              <span>&copy; {new Date().getFullYear()} {profileData.name}</span>
              <span className="hidden text-[#64748B] sm:inline">•</span>
            </div>
            <span className="text-xs font-normal text-[#94A3B8] sm:text-sm sm:font-bold">
              Fullstack Developer &amp; AI Engineer
            </span>
          </div>

          <div className="flex w-full items-center justify-center gap-3 sm:w-auto sm:gap-4">
            <span className="hidden text-[#64748B] md:inline">Dibuat dengan React, Vite &amp; Tailwind CSS</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#24324D] bg-[#101B2C] px-3 py-1.5 text-xs font-mono font-bold text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/60 hover:text-[#7DD3FC] cursor-pointer sm:text-sm"
            >
              <span>Kembali ke Atas</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
