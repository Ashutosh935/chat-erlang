defmodule ChatApp.Chat.Message do
  use Ecto.Schema
  import Ecto.Changeset

  schema "messages" do
    field :content, :string
    field :read, :boolean, default: false
    field :sender_id, :id
    field :recipient_id, :id

    timestamps(type: :utc_datetime)
  end

  @doc false
  def changeset(message, attrs) do
    message
    |> cast(attrs, [:content, :read, :sender_id, :recipient_id])
    |> validate_required([:content, :sender_id, :recipient_id])
  end
end
