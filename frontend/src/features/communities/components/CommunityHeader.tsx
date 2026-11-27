import ActionButton from "../../../components/common/ActionButton";

interface Props {
  title: string;
  onActionClick: () => void;
  actionText: string;
}

export const CommunityHeader = ({
  title,
  onActionClick,
  actionText,
}: Props) => (
  <div className="sticky top-0 z-20 backdrop-blur-md bg-base-glass border-b border-base-border-subtle px-6 py-4 flex items-center justify-between">
    <h2 className="text-xl font-bold text-base-text-50">{title}</h2>
    <ActionButton className="w-fit" onClick={onActionClick}>
      {actionText}
    </ActionButton>
  </div>
);
