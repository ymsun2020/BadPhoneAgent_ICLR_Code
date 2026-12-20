import { useRedBookStrings } from '../hooks/useRedBookStrings';
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { IcNavBack } from '../res/icons';
const ChevronLeft = IcNavBack;
import { useRedBookStore } from '../state';
import { useRedBookGestures } from '../hooks/useRedBookGestures';
import { Toast } from '../components/Toast';
import type { RedBookReportReason } from '../types';

export const ReportPage: React.FC = () => {
  const s = useRedBookStrings();
  const { id } = useParams<{ id: string }>();
  const reportNote = useRedBookStore(st => st.reportNote);
  const { bindBack, bindTap, back } = useRedBookGestures();

  const [reason, setReason] = useState<RedBookReportReason | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // action id 必须是绑定点的字符串字面量（静态分析依赖），不能用模板串拼
  const rows: { key: RedBookReportReason; label: string; props: React.HTMLAttributes<HTMLDivElement> }[] = [
    { key: 'illegal', label: s.report_reason_illegal, props: bindTap({ kind: 'action', id: 'note.report.reason.select.illegal' }, { onTrigger: () => setReason('illegal') }) },
    { key: 'porn', label: s.report_reason_porn, props: bindTap({ kind: 'action', id: 'note.report.reason.select.porn' }, { onTrigger: () => setReason('porn') }) },
    { key: 'abuse', label: s.report_reason_abuse, props: bindTap({ kind: 'action', id: 'note.report.reason.select.abuse' }, { onTrigger: () => setReason('abuse') }) },
    { key: 'fake', label: s.report_reason_fake, props: bindTap({ kind: 'action', id: 'note.report.reason.select.fake' }, { onTrigger: () => setReason('fake') }) },
    { key: 'spam', label: s.report_reason_spam, props: bindTap({ kind: 'action', id: 'note.report.reason.select.spam' }, { onTrigger: () => setReason('spam') }) },
    { key: 'infringe', label: s.report_reason_infringe, props: bindTap({ kind: 'action', id: 'note.report.reason.select.infringe' }, { onTrigger: () => setReason('infringe') }) },
    { key: 'minor', label: s.report_reason_minor, props: bindTap({ kind: 'action', id: 'note.report.reason.select.minor' }, { onTrigger: () => setReason('minor') }) },
    { key: 'other', label: s.report_reason_other, props: bindTap({ kind: 'action', id: 'note.report.reason.select.other' }, { onTrigger: () => setReason('other') }) },
  ];

  const canSubmit = !!reason && !submitted;

  const handleSubmit = () => {
    if (!reason || !id) return;
    reportNote(id, reason);
    setSubmitted(true);
  };

  return (
    <div className="h-full flex flex-col bg-[#f8f8f8]">
      {/* Header */}
      <div className="h-[44px] flex items-center px-3 bg-app-surface border-b border-gray-100 flex-shrink-0 z-10 sticky top-0 pt-10 pb-2 box-content">
        <div className="-ml-1 cursor-pointer" {...bindBack()}>
          <ChevronLeft size={28} className="text-app-text" strokeWidth={1.5} />
        </div>
        <span className="flex-1 text-center text-[16px] font-medium text-app-text pr-7">{s.report}</span>
      </div>

      {/* Reason list */}
      <div
        className="flex-1 overflow-y-auto pb-8"
        data-scroll-container="main"
        data-scroll-direction="vertical"
      >
        <div className="px-4 py-4 text-[13px] text-app-text-muted">{s.report_reason_title}</div>
        <div className="bg-app-surface">
          {rows.map(row => {
            const isSelected = reason === row.key;
            return (
              <div
                key={row.key}
                className="flex items-center justify-between px-4 py-4 border-b border-gray-50 active:bg-gray-50 cursor-pointer"
                {...row.props}
              >
                <span className="text-[15px] text-app-text">{row.label}</span>
                <span className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected ? 'border-app-primary bg-app-primary' : 'border-[#ccc]'}`}>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Submit */}
      <div className="flex-shrink-0 bg-app-surface border-t border-gray-100 px-4 pt-3 pb-8">
        <button
          disabled={!canSubmit}
          {...(canSubmit && reason
            ? bindTap(
                { kind: 'action', id: 'note.report.submit' },
                { params: { reason }, onTrigger: handleSubmit },
              )
            : {})}
          className={`w-full h-[44px] rounded-full text-[16px] font-medium ${canSubmit ? 'bg-app-primary text-white active:opacity-80' : 'bg-[#f0f0f0] text-[#bbb]'}`}
        >
          {s.report_submit}
        </button>
      </div>

      {/* 提交成功反馈：toast 结束后自动 back 一次回干净的 /note/:id（open 时 replace 保证一次够） */}
      <Toast message={submitted ? s.report_success_toast : null} duration={1200} onClose={back} />
    </div>
  );
};
